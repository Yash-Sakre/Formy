"use client";

import { useEffect, useState } from "react";
import { MdRadioButtonChecked } from "react-icons/md";
import { cn } from "@/lib/utils";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import useDesigner from "../hooks/useDesigner";
import {
  ElementsType,
  FormElement,
  FormElementInstance,
  SubmitType,
} from "../FormElements";
import { DesignerElementShell } from "../DesignerElementPreview";
import {
  FormFieldWrapper,
  PropertiesPanel,
  PropertyInputField,
  PropertyOptionsEditor,
  PropertySwitchField,
  normalizeOptions,
} from "./FieldHelpers";

const type: ElementsType = "RadioField";

const extraAttribute = {
  label: "Radio Field",
  helperText: "Select one option.",
  required: false,
  options: ["Option 1", "Option 2", "Option 3"],
};

type CustomInstance = FormElementInstance & {
  extraAttribute: typeof extraAttribute;
};

export const RadioFieldformElement: FormElement = {
  type,
  construct: (id: string) => ({
    id,
    type,
    extraAttribute: { ...extraAttribute, options: [...extraAttribute.options] },
  }),
  designerBtn: {
    icon: MdRadioButtonChecked,
    label: "Radio field",
  },
  designerComponent: DesignerComponent,
  formComponent: FormComponent,
  propertiesComponent: PropertiesComponent,
  validate: (formElement: FormElementInstance, currentValue: string) => {
    const element = formElement as CustomInstance;
    const options = normalizeOptions(element.extraAttribute.options);
    if (!currentValue) {
      return !element.extraAttribute.required;
    }
    return options.includes(currentValue);
  },
};

function DesignerComponent({
  elementInstance,
}: {
  elementInstance: FormElementInstance;
}) {
  const element = elementInstance as CustomInstance;
  const { label, helperText, required, options } = element.extraAttribute;

  return (
    <DesignerElementShell
      badge="Single choice"
      title={label}
      meta={`${options.length} options`}
      helperText={helperText}
      required={required}
      tone="emerald"
    >
      <div className="space-y-2">
        {options.slice(0, 3).map((option) => (
          <div
            key={option}
            className="flex items-center gap-3 rounded-[16px] border border-white/10 bg-black/35 px-4 py-3"
          >
            <div className="h-4 w-4 rounded-full border border-white/30" />
            <span className="text-sm text-white/75">{option}</span>
          </div>
        ))}
      </div>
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
        updateElement(element.id, {
          ...element,
          extraAttribute: {
            ...values,
            options: normalizeOptions(values.options),
          },
        })
      }
    >
      <PropertyInputField
        label="Label"
        description="Shown above the radio choices."
        value={values.label}
        onChange={(value) => setValues((current) => ({ ...current, label: value }))}
      />
      <PropertyInputField
        label="Helper Text"
        description="Optional text below the field."
        value={values.helperText}
        onChange={(value) =>
          setValues((current) => ({ ...current, helperText: value }))
        }
      />
      <PropertyOptionsEditor
        options={values.options}
        onChange={(options) => setValues((current) => ({ ...current, options }))}
      />
      <PropertySwitchField
        label="Required"
        description="Require users to choose one option."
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
  const { label, helperText, required, options } = element.extraAttribute;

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
      <RadioGroup
        value={value}
        onValueChange={(nextValue) => {
          setValue(nextValue);
          setError(!RadioFieldformElement.validate(element, nextValue));
          submitValue?.(element.id, nextValue);
        }}
        className={cn(
          "w-full rounded-lg border p-4",
          error && "border-red-500",
        )}
      >
        {options.map((option) => (
          <div key={option} className="flex items-center gap-3">
            <RadioGroupItem value={option} id={`${element.id}-${option}`} />
            <Label htmlFor={`${element.id}-${option}`}>{option}</Label>
          </div>
        ))}
      </RadioGroup>
    </FormFieldWrapper>
  );
}
