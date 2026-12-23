import Matter from 'matter-js';

const WALL_THICKNESS = 1000;
const CEILING_CATEGORY = 0x0002;
const COLLIDE_WITH_ALL = 0xffffffff;
const COLLIDE_EXCEPT_CEILING = COLLIDE_WITH_ALL & ~CEILING_CATEGORY;
const DRAG_STIFFNESS = 0.12;
const MAX_FRAME_MS = 1000 / 30;
const SHUFFLE_SPEED = { x: 24, y: 22, spin: 0.25 } as const;

/** Случайное число от -1 до 1. */
const randomSigned = () => Math.random() * 2 - 1;

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max);

export interface PillWorld {
  shuffle: () => void;
  reset: () => void;
  setPaused: (isPaused: boolean) => void;
  destroy: () => void;
}

/**
 * Превращает HTML-плашки в физические тела. Matter.js считает движение, а рисует
 * по-прежнему браузер: текст остаётся чётким, выделяемым и доступным.
 */
export function createPillWorld(container: HTMLElement, pills: HTMLElement[]): PillWorld {
  const { clientWidth: width, clientHeight: height } = container;
  const engine = Matter.Engine.create({ enableSleeping: true });
  const abortController = new AbortController();

  const bodies = pills.map((pill) => {
    const { offsetWidth, offsetHeight } = pill;
    const body = Matter.Bodies.rectangle(
      offsetWidth / 2 + Math.random() * Math.max(width - offsetWidth, 0),
      -Math.random() * height * 1.5 - offsetHeight,
      offsetWidth,
      offsetHeight,
      {
        chamfer: { radius: offsetHeight / 2 - 1 },
        restitution: 0.45,
        friction: 0.2,
        angle: randomSigned() * 0.4,
        collisionFilter: { mask: COLLIDE_EXCEPT_CEILING },
      },
    );

    const start = { position: { ...body.position }, angle: body.angle };

    return { pill, body, start, offsetWidth, offsetHeight };
  });

  const createWall = (x: number, y: number, wallWidth: number, wallHeight: number) =>
    Matter.Bodies.rectangle(x, y, wallWidth, wallHeight, { isStatic: true });

  const ceiling = createWall(
    width / 2,
    -WALL_THICKNESS / 2,
    width + WALL_THICKNESS * 2,
    WALL_THICKNESS,
  );
  ceiling.collisionFilter.category = CEILING_CATEGORY;

  Matter.Composite.add(engine.world, [
    ceiling,
    ...bodies.map(({ body }) => body),
    createWall(
      width / 2,
      height + WALL_THICKNESS / 2,
      width + WALL_THICKNESS * 2,
      WALL_THICKNESS,
    ),
    createWall(-WALL_THICKNESS / 2, 0, WALL_THICKNESS, height * 6),
    createWall(width + WALL_THICKNESS / 2, 0, WALL_THICKNESS, height * 6),
  ]);

  /** Точка захвата не выходит за рамку, поэтому плашку нельзя утащить сквозь стену. */
  const toLocalPoint = ({ clientX, clientY }: PointerEvent) => {
    const { left, top } = container.getBoundingClientRect();
    return {
      x: clamp(clientX - left - container.clientLeft, width),
      y: clamp(clientY - top - container.clientTop, height),
    };
  };

  for (const { pill, body } of bodies) {
    pill.addEventListener(
      'pointerdown',
      (event) => {
        const start = toLocalPoint(event);
        const drag = Matter.Constraint.create({
          pointA: start,
          bodyB: body,
          pointB: Matter.Vector.sub(start, body.position),
          length: 0,
          stiffness: DRAG_STIFFNESS,
        });
        const dragController = new AbortController();
        const options = { signal: dragController.signal };
        const release = () => {
          dragController.abort();
          Matter.Composite.remove(engine.world, drag);
        };

        event.preventDefault();
        pill.setPointerCapture(event.pointerId);
        Matter.Sleeping.set(body, false);
        Matter.Composite.add(engine.world, drag);

        pill.addEventListener(
          'pointermove',
          (moveEvent) => {
            drag.pointA = toLocalPoint(moveEvent);
            Matter.Sleeping.set(body, false);
          },
          options,
        );
        pill.addEventListener('pointerup', release, options);
        pill.addEventListener('pointercancel', release, options);
      },
      { signal: abortController.signal },
    );
  }

  let frameId = 0;
  let previousTime: number | null = null;

  const renderFrame = (time: number) => {
    const elapsed = previousTime === null ? 0 : time - previousTime;
    previousTime = time;
    Matter.Engine.update(engine, Math.min(elapsed, MAX_FRAME_MS));

    for (const { pill, body, offsetWidth, offsetHeight } of bodies) {
      // Плашка влетает сверху, а как только оказалась внутри, потолок для неё закрывается.
      if (body.bounds.min.y >= 0) body.collisionFilter.mask = COLLIDE_WITH_ALL;

      const x = body.position.x - offsetWidth / 2;
      const y = body.position.y - offsetHeight / 2;
      pill.style.transform = `translate(${x}px, ${y}px) rotate(${body.angle}rad)`;
    }

    frameId = requestAnimationFrame(renderFrame);
  };

  const setPaused = (isPaused: boolean) => {
    cancelAnimationFrame(frameId);
    previousTime = null;
    if (!isPaused) frameId = requestAnimationFrame(renderFrame);
  };

  return {
    setPaused,
    shuffle: () => {
      for (const { body } of bodies) {
        Matter.Sleeping.set(body, false);
        Matter.Body.setVelocity(body, {
          x: randomSigned() * SHUFFLE_SPEED.x,
          y: -Math.random() * SHUFFLE_SPEED.y,
        });
        Matter.Body.setAngularVelocity(body, randomSigned() * SHUFFLE_SPEED.spin);
      }
    },
    reset: () => {
      for (const { body, start } of bodies) {
        body.collisionFilter.mask = COLLIDE_EXCEPT_CEILING;
        Matter.Sleeping.set(body, false);
        Matter.Body.setPosition(body, start.position);
        Matter.Body.setAngle(body, start.angle);
        Matter.Body.setVelocity(body, { x: 0, y: 0 });
        Matter.Body.setAngularVelocity(body, 0);
      }
    },
    destroy: () => {
      setPaused(true);
      abortController.abort();
      Matter.Engine.clear(engine);
      for (const { pill } of bodies) pill.style.removeProperty('transform');
    },
  };
}
