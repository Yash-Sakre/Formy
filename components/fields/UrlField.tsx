"use client";

import { useEffect, useState } from "react";
import { FiLink } from "react-icons/fi";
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

const type: ElementsType = "UrlField";

const extraAttribute = {
  label: "URL Field",
  helperText: "Paste a complete link including https://",
  placeholder: "https://example.com",
  required: false,
};

type CustomInstance = FormElementInstance & {
  extraAttribute: typeof extraAttribute;
};

function isValidUrl(value: string) {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

export const UrlFieldformElement: FormElement = {
  type,
  construct: (id: string) => ({
    id,
    type,
    extraAttribute: { ...extraAttribute },
  }),
  designerBtn: {
    icon: FiLink,
    label: "URL field",
  },
  designerComponent: DesignerComponent,
  formComponent: FormComponent,
  propertiesComponent: PropertiesComponent,
  validate: (formElement: FormElementInstance, currentValue: string) => {
    const element = formElement as CustomInstance;
    if (!hasValue(currentValue)) {
      return !element.extraAttribute.required;
    }
    return isValidUrl(currentValue.trim());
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
      badge="Link input"
      title={label}
      helperText={helperText}
      required={required}
      tone="cyan"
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
        description="Shown above the URL input."
        value={values.label}
        onChange={(value) => setValues((current) => ({ ...current, label: value }))}
      />
      <PropertyInputField
        label="Placeholder"
        description="Example link shown inside the input."
        value={values.placeholder}
        onChange={(value) =>
          setValues((current) => ({ ...current, placeholder: value }))
        }
      />
      <PropertyInputField
        label="Helper Text"
        description="Optional helper text."
        value={values.helperText}
        onChange={(value) =>
          setValues((current) => ({ ...current, helperText: value }))
        }
      />
      <PropertySwitchField
        label="Required"
        description="Require a valid URL before submission."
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
        type="url"
        value={value}
        placeholder={placeholder}
        className={cn(error && "border-red-500")}
        onChange={(e) => setValue(e.target.value)}
        onBlur={(e) => {
          const nextValue = e.target.value;
          setError(!UrlFieldformElement.validate(element, nextValue));
          submitValue?.(element.id, nextValue);
        }}
      />
    </FormFieldWrapper>
  );
}
