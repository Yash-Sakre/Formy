"use client";

import { useEffect, useState } from "react";
import { MdAlternateEmail } from "react-icons/md";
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
import { cn } from "@/lib/utils";

const type: ElementsType = "EmailField";

const extraAttribute = {
  label: "Email Field",
  helperText: "We will never share your email.",
  placeholder: "name@example.com",
  required: false,
};

type CustomInstance = FormElementInstance & {
  extraAttribute: typeof extraAttribute;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const EmailFieldformElement: FormElement = {
  type,
  construct: (id: string) => ({
    id,
    type,
    extraAttribute: { ...extraAttribute },
  }),
  designerBtn: {
    icon: MdAlternateEmail,
    label: "Email field",
  },
  designerComponent: DesignerComponent,
  formComponent: FormComponent,
  propertiesComponent: PropertiesComponent,
  validate: (formElement: FormElementInstance, currentValue: string) => {
    const element = formElement as CustomInstance;
    if (!hasValue(currentValue)) {
      return !element.extraAttribute.required;
    }
    return emailRegex.test(currentValue.trim());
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
      badge="Email input"
      title={label}
      helperText={helperText}
      required={required}
      tone="cyan"
    >
      <DesignerPreviewInput
        placeholder={placeholder}
        prefix={<span className="text-white/35">@</span>}
      />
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

  const saveChanges = () => {
    updateElement(element.id, {
      ...element,
      extraAttribute: values,
    });
  };

  return (
    <PropertiesPanel onSave={saveChanges}>
      <PropertyInputField
        label="Label"
        description="Shown above the email input."
        value={values.label}
        onChange={(value) => setValues((current) => ({ ...current, label: value }))}
      />
      <PropertyInputField
        label="Placeholder"
        description="Short example text inside the input."
        value={values.placeholder}
        onChange={(value) =>
          setValues((current) => ({ ...current, placeholder: value }))
        }
      />
      <PropertyInputField
        label="Helper Text"
        description="Optional guidance shown below the field."
        value={values.helperText}
        onChange={(value) =>
          setValues((current) => ({ ...current, helperText: value }))
        }
      />
      <PropertySwitchField
        label="Required"
        description="Require a valid email before submission."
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
        type="email"
        value={value}
        placeholder={placeholder}
        className={cn(error && "border-red-500")}
        onChange={(e) => setValue(e.target.value)}
        onBlur={(e) => {
          const nextValue = e.target.value;
          const valid = EmailFieldformElement.validate(element, nextValue);
          setError(!valid);
          if (submitValue) {
            submitValue(element.id, nextValue);
          }
        }}
      />
    </FormFieldWrapper>
  );
}
