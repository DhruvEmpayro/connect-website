import { ACTS } from "@/components/ui/jumperActs";
import { bodyOf } from "@/components/ui/jumperBody";
import { HALF } from "@/components/ui/jumperKit";
import { idle } from "@/components/ui/jumperStory";
import { SCENES } from "@/components/ui/jumperScenes";
import { climb, idea, peek, pointAt, reachSaving, ride, showFree, shrug } from "@/components/ui/jumperTurns";

const numbers = (value: unknown): number[] =>
  typeof value === "number" ? [value] : value && typeof value === "object" ? Object.values(value).flatMap(numbers) : [];

test.each(Object.entries({ ...ACTS, ...SCENES }))("%s: stays on the stage, and leaves it empty for the jumps", (_, build) => {
  const act = build();
  expect(act.total).toBeLessThan(11);
  for (let time = 0; time <= act.total; time += 1 / 30) {
    const pose = act.poseAt(time);
    const pieces = [...bodyOf(pose), ...act.scene(time)];
    expect(numbers(pieces).every(Number.isFinite)).toBe(true);
    // Under the buttons, and inside the picture.
    for (const { at } of act.scene(time)) {
      expect(Math.abs(at[0])).toBeLessThan(HALF);
      expect(at[1]).toBeLessThan(125);
    }
  }
  expect(act.scene(act.total).filter((piece) => !piece.shade)).toEqual([]);
  expect(Math.abs(act.poseAt(act.total).x)).toBeLessThan(120);
});

test.each(Object.entries({ climb: climb(20), pointAt: pointAt(-300, 300), reachSaving: reachSaving(200, 0), shrug: shrug(5), showFree: showFree(), idea: idea(), ride: ride(), peek: peek() }))("%s: can be drawn at every moment", (_, turn) => {
  for (let time = 0; time <= turn.total + 0.5; time += 1 / 30) {
    expect(numbers([...bodyOf(turn.poseAt(time)), ...(turn.scene?.(time) ?? [])]).every(Number.isFinite)).toBe(true);
  }
});

test("pointing at a plan ends on that plan", () => {
  const turn = pointAt(-300, 300);
  expect(turn.poseAt(0).x).toBe(-300);
  expect(turn.poseAt(turn.total).x).toBe(300);
});

test("someone who waits keeps moving, and starts from the pose they ended in", () => {
  const rest = climb().poseAt(climb().total);
  const start = idle(rest, 0);
  expect(start.hands).toEqual(rest.hands);
  expect(start.lift).toBeCloseTo(rest.lift);
  let last = start;
  for (let time = 1 / 30; time < 30; time += 1 / 30) {
    const now = idle(rest, time);
    expect(numbers(bodyOf(now)).every(Number.isFinite)).toBe(true);
    // Always in motion, and never with a jerk.
    expect(now.hips).not.toEqual(last.hips);
    now.hands.forEach((hand, i) => hand.forEach((value, axis) => expect(Math.abs(value - last.hands[i][axis])).toBeLessThan(9)));
    last = now;
  }
});
