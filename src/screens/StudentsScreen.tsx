import { View } from "nsh";
import { studentView } from "../services";
import { StudentForm } from "./StudentForm";
import { StudentList } from "./StudentList";
import { StudentProfile } from "./StudentProfile";

export function StudentsScreen() {
  const view = () => studentView();
  const profileId = () => {
    const v = view();
    return v.name === "profile" ? v.id : "";
  };
  const formId = () => {
    const v = view();
    return v.name === "form" ? v.id : null;
  };

  return (
    <View class="flex-1">
      <If when={view().name === "list"}>
        <StudentList />
      </If>
      <If when={view().name === "profile"}>
        <StudentProfile id={profileId()} />
      </If>
      <If when={view().name === "form"}>
        <StudentForm id={formId()} />
      </If>
    </View>
  );
}
