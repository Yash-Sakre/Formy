"use client";

import { useEffect, useState } from "react";
import { RiLockPasswordLine } from "react-icons/ri";
import { cn } from "@/lib/utils";
import { Input } from "../ui/input";
import useDesigner from "../hooks/useDesigner";
import {
  ElementsType,
  FormElement,
  FormElementInstance,
  SubmitType,
} from "../FormElements";
import {
  DesignerElementShell,
  DesignerPreviewInput,
} from "../DesignerElementPreview";
import {
  FormFieldWrapper,
  PropertiesPanel,
  PropertyInputField,
  PropertySwitchField,
  hasValue,
} from "./FieldHelpers";

const type: ElementsType = "PasswordField";

const extraAttribute = {
  label: "Password Field",
  helperText: "Use at least 8 characters.",
  placeholder: "Enter a secure password",
  required: false,
};

type CustomInstance = FormElementInstance & {
  extraAttribute: typeof extraAttribute;
};

export const PasswordFieldformElement: FormElement = {
  type,
  construct: (id: string) => ({
    id,
    type,
    extraAttribute: { ...extraAttribute },
  }),
  designerBtn: {
    icon: RiLockPasswordLine,
    label: "Password field",
  },
  designerComponent: DesignerComponent,
  formComponent: FormComponent,
  propertiesComponent: PropertiesComponent,
  validate: (formElement: FormElementInstance, currentValue: string) => {
    const element = formElement as CustomInstance;
    if (!hasValue(currentValue)) {
      return !element.extraAttribute.required;
    }
    return currentValue.length >= 8;
  },
};

function DesignerComponent({
  elementInstance,
}: {
  elementInstance: FormElementInstance;
}) {
  const element = elementInstance as CustomInstance;
  const { label, helperText, placeholder, required } = element.extraAttribute;

  return (
    <DesignerElementShell
      badge="Password input"
      title={label}
      helperText={helperText}
      required={required}
      tone="amber"
    >
      <DesignerPreviewInput placeholder={placeholder} />
    </DesignerElementShell>
  );
}

function PropertiesComponent({
  elementInstance,
}: {
  elementInstance: FormElementInstance;
}) {
  const element = elementInstance as CustomInstance;
  const { updateElement } = useDesigner();
  const [values, setValues] = useState(element.extraAttribute);

  useEffect(() => {
    setValues(element.extraAttribute);
  }, [element]);

  return (
    <PropertiesPanel
      onSave={() =>
        updateElement(element.id, { ...element, extraAttribute: values })
      }
    >
      <PropertyInputField
        label="Label"
        description="Shown above the password input."
        value={values.label}
        onChange={(value) => setValues((current) => ({ ...current, label: value }))}
      />
      <PropertyInputField
        label="Placeholder"
        description="Hint text shown inside the input."
        value={values.placeholder}
        onChange={(value) =>
          setValues((current) => ({ ...current, placeholder: value }))
        }
      />
      <PropertyInputField
        label="Helper Text"
        description="Explain password requirements if needed."
        value={values.helperText}
        onChange={(value) =>
          setValues((current) => ({ ...current, helperText: value }))
        }
      />
      <PropertySwitchField
        label="Required"
        description="Require at least 8 characters."
        checked={values.required}
        onCheckedChange={(value) =>
          setValues((current) => ({ ...current, required: value }))
        }
      />
    </PropertiesPanel>
  );
}

function FormComponent({
  elementInstance,
  submitValue,
  isValid,
  defaultValue,
}: {
  elementInstance: FormElementInstance;
  submitValue?: SubmitType;
  isValid?: boolean;
  defaultValue?: string;
}) {
  const element = elementInstance as CustomInstance;
  const [value, setValue] = useState(defaultValue || "");
  const [error, setError] = useState(false);
  const { label, helperText, placeholder, required } = element.extraAttribute;

  useEffect(() => {
    setError(isValid === true);
  }, [isValid]);

  return (
    <FormFieldWrapper
      label={label}
      helperText={helperText}
      required={required}
      error={error}
    >
      <Input
        type="password"
        value={value}
        placeholder={placeholder}
        className={cn(error && "border-red-500")}
        onChange={(e) => setValue(e.target.value)}
        onBlur={(e) => {
          const nextValue = e.target.value;
          setError(!PasswordFieldformElement.validate(element, nextValue));
          submitValue?.(element.id, nextValue);
        }}
      />
    </FormFieldWrapper>
  );
}
