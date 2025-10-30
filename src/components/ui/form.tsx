// Form.tsx (React Native version)

import React, { createContext, useContext, useId } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { Controller, ControllerProps, FieldPath, FieldValues, FormProvider, useFormContext } from "react-hook-form";

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = {
  name: TName;
};

const FormFieldContext = createContext<FormFieldContextValue>({} as FormFieldContextValue);
const FormItemContext = createContext<{ id: string }>({} as { id: string });

export const Form = FormProvider;

// ✅ FormField Wrapper
export const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
};

// ✅ Hook for getting field + validation state
export const useFormField = () => {
  const fieldContext = useContext(FormFieldContext);
  const itemContext = useContext(FormItemContext);
  const { getFieldState, formState } = useFormContext();

  if (!fieldContext) throw new Error("useFormField must be used within <FormField>");

  const fieldState = getFieldState(fieldContext.name, formState);
  const { id } = itemContext;

  return {
    id,
    name: fieldContext.name,
    error: fieldState.error,
    formItemId: `${id}-item`,
    formDescriptionId: `${id}-desc`,
    formMessageId: `${id}-msg`,
  };
};

// ✅ Form Item Container
export const FormItem = React.forwardRef<View, React.ComponentPropsWithoutRef<typeof View>>(
  ({ style, ...props }, ref) => {
    const id = useId();
    return (
      <FormItemContext.Provider value={{ id }}>
        <View ref={ref} style={[styles.formItem, style]} {...props} />
      </FormItemContext.Provider>
    );
  }
);
FormItem.displayName = "FormItem";

// ✅ Label
export const FormLabel = ({ children }: { children: React.ReactNode }) => {
  const { error } = useFormField();
  return <Text style={[styles.label, error && styles.labelError]}>{children}</Text>;
};

// ✅ Input / Control wrapper
export const FormControl = React.forwardRef<TextInput, React.ComponentPropsWithoutRef<typeof TextInput>>(
  (props, ref) => {
    const { error } = useFormField();
    return (
      <TextInput
        ref={ref}
        style={[styles.input, error && styles.inputError]}
        placeholderTextColor="#888"
        {...props}
      />
    );
  }
);
FormControl.displayName = "FormControl";

// ✅ Description text
export const FormDescription = ({ children }: { children: React.ReactNode }) => (
  <Text style={styles.description}>{children}</Text>
);

// ✅ Error message
export const FormMessage = ({ children }: { children?: React.ReactNode }) => {
  const { error } = useFormField();
  const message = error ? String(error?.message) : children;
  if (!message) return null;
  return <Text style={styles.error}>{message}</Text>;
};

// ✅ Styles
const styles = StyleSheet.create({
  formItem: {
    marginVertical: 8,
  },
  label: {
    fontSize: 14,
    color: "#222",
    marginBottom: 4,
  },
  labelError: {
    color: "#e63946",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
    color: "#000",
  },
  inputError: {
    borderColor: "#e63946",
  },
  description: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  error: {
    fontSize: 12,
    color: "#e63946",
    marginTop: 4,
  },
});
