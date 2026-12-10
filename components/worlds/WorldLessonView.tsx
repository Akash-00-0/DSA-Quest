"use client";

import type { ComponentType } from "react";
import type { LessonViewProps } from "./LessonViewProps";
import WorldOneLessonView from "./world-01/LessonView";
import WorldTwoLessonView from "./world-02/LessonView";
import WorldThreeLessonView from "./world-03/LessonView";
import WorldFourLessonView from "./world-04/LessonView";
import WorldFiveLessonView from "./world-05/LessonView";
import WorldSixLessonView from "./world-06/LessonView";
import WorldSevenLessonView from "./world-07/LessonView";
import WorldEightLessonView from "./world-08/LessonView";
import WorldNineLessonView from "./world-09/LessonView";
import WorldTenLessonView from "./world-10/LessonView";
import WorldElevenLessonView from "./world-11/LessonView";
import WorldTwelveLessonView from "./world-12/LessonView";
import WorldThirteenLessonView from "./world-13/LessonView";
import WorldFourteenLessonView from "./world-14/LessonView";
import WorldFifteenLessonView from "./world-15/LessonView";
import WorldSixteenLessonView from "./world-16/LessonView";
import WorldSeventeenLessonView from "./world-17/LessonView";
import WorldEighteenLessonView from "./world-18/LessonView";
import WorldNineteenLessonView from "./world-19/LessonView";
import WorldTwentyLessonView from "./world-20/LessonView";

const worldViews: Record<number, ComponentType<LessonViewProps> | undefined> = {
  1: WorldOneLessonView,
  2: WorldTwoLessonView,
  3: WorldThreeLessonView,
  4: WorldFourLessonView,
  5: WorldFiveLessonView,
  6: WorldSixLessonView,
  7: WorldSevenLessonView,
  8: WorldEightLessonView,
  9: WorldNineLessonView,
  10: WorldTenLessonView,
  11: WorldElevenLessonView,
  12: WorldTwelveLessonView,
  13: WorldThirteenLessonView,
  14: WorldFourteenLessonView,
  15: WorldFifteenLessonView,
  16: WorldSixteenLessonView,
  17: WorldSeventeenLessonView,
  18: WorldEighteenLessonView,
  19: WorldNineteenLessonView,
  20: WorldTwentyLessonView,
};

export default function WorldLessonView(props: LessonViewProps) {
  const View = worldViews[props.world.id];
  if (!View) return <p role="alert">No lesson view is available for World {props.world.id}.</p>;
  return <View {...props} />;
}
