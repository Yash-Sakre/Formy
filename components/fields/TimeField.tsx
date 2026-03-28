"use client";

import { useEffect, useState } from "react";
import { AiOutlineClockCircle } from "react-icons/ai";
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

const type: ElementsType = "TimeField";

const extraAttribute = {
  label: "Time Field",
  helperText: "Choose a time slot.",
  required: false,
};

type CustomInstance = FormElementInstance & {
  extraAttribute: typeof extraAttribute;
};

export const TimeFieldformElement: FormElement = {
  type,
  construct: (id: string) => ({
    id,
    type,
    extraAttribute: { ...extraAttribute },
  }),
  designerBtn: {
    icon: AiOutlineClockCircle,
    label: "Time field",
  },
  designerComponent: DesignerComponent,
  formComponent: FormComponent,
  propertiesComponent: PropertiesComponent,
  validate: (formElement: FormElementInstance, currentValue: string) => {
    const element = formElement as CustomInstance;
    if (!hasValue(currentValue)) {
      return !element.extraAttribute.required;
    }
    return /^\d{2}:\d{2}$/.test(currentValue);
  },
};

function DesignerComponent({
  elementInstance,
}: {
  elementInstance: FormElementInstance;
}) {
  const element = elementInstance as CustomInstance;
  const { label, helperText, required } = element.extraAttribute;

  return (
    <DesignerElementShell
      badge="Time input"
      title={label}
      helperText={helperText}
      required={required}
      tone="amber"
    >
      <DesignerPreviewInput
        placeholder="Select time"
        prefix={<AiOutlineClockCircle className="h-4 w-4 text-white/35" />}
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

  return (
    <PropertiesPanel
      onSave={() =>
        updateElement(element.id, { ...element, extraAttribute: values })
      }
    >
      <PropertyInputField
        label="Label"
        description="Shown above the time input."
        value={values.label}
        onChange={(value) => setValues((current) => ({ ...current, label: value }))}
      />
      <PropertyInputField
        label="Helper Text"
        description="Optional guidance below the input."
        value={values.helperText}
        onChange={(value) =>
          setValues((current) => ({ ...current, helperText: value }))
        }
      />
      <PropertySwitchField
        label="Required"
        description="Require a time before submission."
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
  const { label, helperText, required } = element.extraAttribute;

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
        type="time"
        value={value}
        className={cn(error && "border-red-500")}
        onChange={(e) => {
          setValue(e.target.value);
          submitValue?.(element.id, e.target.value);
        }}
        onBlur={(e) => {
          setError(!TimeFieldformElement.validate(element, e.target.value));
        }}
      />
    </FormFieldWrapper>
  );
}
