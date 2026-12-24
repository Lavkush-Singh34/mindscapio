import { View } from "nsh";
import { SECTIONS } from "../models";
import { NavItem } from "./NavItem";
import { ScreenHeader } from "./ScreenHeader";

const OVERFLOW = SECTIONS.filter((section) => !section.inBottomBar);

export function MoreMenu() {
  return (
    <View class="flex-1">
      <ScreenHeader title="More" />
      <View class="gap-1 p-3">
        <Each of={OVERFLOW}>{(section) => <NavItem section={section()} />}</Each>
      </View>
    </View>
  );
}
