import { CreateTaskForm } from "@/components/screens/tasks/create-task-form";
import { TaskList } from "@/components/screens/tasks/task-list";
import { TasksHeader } from "@/components/screens/tasks/tasks-header";
import { FormScrollView } from "@/components/ui/screen-containers/form-scroll-view";

export function TasksScreen() {
  return (
    <FormScrollView className="flex-1" contentContainerClassName="gap-8 pb-8 pt-12">
      <TasksHeader />
      <CreateTaskForm onSubmit={async () => {}} />
      <TaskList tasks={[]} onToggle={() => {}} onDelete={() => {}} />
    </FormScrollView>
  );
}
