import { Toaster } from "@/components/ui/sonner";

export function Toast() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast: "font-body text-sm",
          title: "font-display font-semibold",
        },
      }}
      richColors
    />
  );
}
