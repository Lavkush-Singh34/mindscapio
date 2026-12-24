import { mount, View, windowSize } from "nsh";
import { BottomBar, MoreMenu, Sidebar } from "./src/components";
import { SECTIONS } from "./src/models";
import { DashboardScreen, PlaceholderScreen, SettingsScreen, StudentsScreen } from "./src/screens";
import { currentSection, menuOpen } from "./src/services";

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
          <If when={showMenu()}>
            <MoreMenu />
          </If>
          <Each of={SECTIONS}>
            {(section) => (
              <If when={!showMenu() && currentSection() === section().id}>
                <If when={section().id === "dashboard"}>
                  <DashboardScreen />
                </If>
                <If when={section().id === "students"}>
                  <StudentsScreen />
                </If>
                <If when={section().id === "settings"}>
                  <SettingsScreen />
                </If>
                <If when={!["dashboard", "students", "settings"].includes(section().id)}>
                  <PlaceholderScreen section={section()} />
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
