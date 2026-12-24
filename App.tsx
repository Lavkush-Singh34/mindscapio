import { mount, Text, View, windowSize } from "nsh";
import { BottomBar, MoreMenu, Sidebar } from "./src/components";
import { SECTIONS } from "./src/models";
import { AttendanceScreen, ClassesScreen, DashboardScreen, HomeworkScreen, MaterialsScreen, SettingsScreen, StudentsScreen, TestsScreen } from "./src/screens";
import { courseError, coursesReady, currentSection, menuOpen, studentError, studentsReady, workError, workReady } from "./src/services";

const WIDE_BREAKPOINT = 768;

function App() {
  const isWide = () => windowSize().width >= WIDE_BREAKPOINT;
  const showMenu = () => !isWide() && menuOpen();

  return (
    <View class="flex-1 pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] bg-background">
      <View class="flex-1 flex-row">
        <If when={isWide()}>
          <Sidebar />
        </If>
        <View class="flex-1">
          <If when={studentError()}>
            <Text class="p-3 font-semibold text-foreground">{studentError()}</Text>
          </If>
          <If when={courseError()}>
            <Text class="p-3 font-semibold text-foreground">{courseError()}</Text>
          </If>
          <If when={workError()}>
            <Text class="p-3 font-semibold text-foreground">{workError()}</Text>
          </If>
          <If when={!studentsReady() || !coursesReady() || !workReady()}>
            <Text class="p-4 text-muted-foreground">Loading…</Text>
          </If>
          <If when={showMenu()}>
            <MoreMenu />
          </If>
          <Each of={SECTIONS}>
            {(section) => (
              <If when={studentsReady() && coursesReady() && workReady() && !showMenu() && currentSection() === section().id}>
                <If when={section().id === "dashboard"}>
                  <DashboardScreen />
                </If>
                <If when={section().id === "students"}>
                  <StudentsScreen />
                </If>
                <If when={section().id === "classes"}>
                  <ClassesScreen />
                </If>
                <If when={section().id === "materials"}>
                  <MaterialsScreen />
                </If>
                <If when={section().id === "homework"}>
                  <HomeworkScreen />
                </If>
                <If when={section().id === "tests"}>
                  <TestsScreen />
                </If>
                <If when={section().id === "attendance"}>
                  <AttendanceScreen />
                </If>
                <If when={section().id === "settings"}>
                  <SettingsScreen />
                </If>
              </If>
            )}
          </Each>
        </View>
      </View>
      <If when={!isWide()}>
        <BottomBar />
      </If>
    </View>
  );
}

mount(App);
