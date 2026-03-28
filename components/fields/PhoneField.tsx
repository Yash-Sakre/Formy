"use client";

import { useEffect, useState } from "react";
import { FiPhone } from "react-icons/fi";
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

const type: ElementsType = "PhoneField";

const extraAttribute = {
  label: "Phone Field",
  helperText: "Include country code if needed.",
  placeholder: "+91 98765 43210",
  required: false,
};

type CustomInstance = FormElementInstance & {
  extraAttribute: typeof extraAttribute;
};

function isPhoneNumberValid(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export const PhoneFieldformElement: FormElement = {
  type,
  construct: (id: string) => ({
    id,
    type,
    extraAttribute: { ...extraAttribute },
  }),
  designerBtn: {
    icon: FiPhone,
    label: "Phone field",
  },
  designerComponent: DesignerComponent,
  formComponent: FormComponent,
  propertiesComponent: PropertiesComponent,
  validate: (formElement: FormElementInstance, currentValue: string) => {
    const element = formElement as CustomInstance;
    if (!hasValue(currentValue)) {
      return !element.extraAttribute.required;
    }
    return isPhoneNumberValid(currentValue);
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
      badge="Phone input"
      title={label}
      helperText={helperText}
      required={required}
      tone="emerald"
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
        description="Shown above the phone input."
        value={values.label}
        onChange={(value) => setValues((current) => ({ ...current, label: value }))}
      />
      <PropertyInputField
        label="Placeholder"
        description="Example phone number shown inside the field."
        value={values.placeholder}
        onChange={(value) =>
          setValues((current) => ({ ...current, placeholder: value }))
        }
      />
      <PropertyInputField
        label="Helper Text"
        description="Short help text for the respondent."
        value={values.helperText}
        onChange={(value) =>
          setValues((current) => ({ ...current, helperText: value }))
        }
      />
      <PropertySwitchField
        label="Required"
        description="Require a valid phone number."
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
        type="tel"
        value={value}
        placeholder={placeholder}
        className={cn(error && "border-red-500")}
        onChange={(e) => setValue(e.target.value)}
        onBlur={(e) => {
          const nextValue = e.target.value;
          setError(!PhoneFieldformElement.validate(element, nextValue));
          submitValue?.(element.id, nextValue);
        }}
      />
    </FormFieldWrapper>
  );
}
