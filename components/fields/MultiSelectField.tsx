"use client";

import { useEffect, useState } from "react";
import { ListChecks } from "lucide-react";
import { cn } from "@/lib/utils";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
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
  parseStringArray,
} from "./FieldHelpers";

const type: ElementsType = "MultiSelectField";

const extraAttribute = {
  label: "Multi Select Field",
  helperText: "Select all that apply.",
  required: false,
  options: ["Option 1", "Option 2", "Option 3"],
};

type CustomInstance = FormElementInstance & {
  extraAttribute: typeof extraAttribute;
};

function validateMultiSelect(
  formElement: FormElementInstance,
  currentValue: string,
) {
  const element = formElement as CustomInstance;
  const selectedOptions = parseStringArray(currentValue);
  const availableOptions = normalizeOptions(element.extraAttribute.options);

  if (selectedOptions.length === 0) {
    return !element.extraAttribute.required;
  }

  return selectedOptions.every((option) => availableOptions.includes(option));
}

export const MultiSelectFieldformElement: FormElement = {
  type,
  construct: (id: string) => ({
    id,
    type,
    extraAttribute: { ...extraAttribute, options: [...extraAttribute.options] },
  }),
  designerBtn: {
    icon: ListChecks,
    label: "Multi select",
  },
  designerComponent: DesignerComponent,
  formComponent: FormComponent,
  propertiesComponent: PropertiesComponent,
  validate: validateMultiSelect,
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
      badge="Multiple choice"
      title={label}
      meta={`${options.length} options`}
      helperText={helperText}
      required={required}
      tone="fuchsia"
    >
      <div className="space-y-2">
        {options.slice(0, 3).map((option, index) => (
          <div
            key={option}
            className="flex items-center gap-3 rounded-[16px] border border-white/10 bg-black/35 px-4 py-3"
          >
            <div
              className={cn(
                "flex h-4 w-4 items-center justify-center rounded border",
                index === 0
                  ? "border-fuchsia-300/60 bg-fuchsia-400/20"
                  : "border-white/20 bg-white/[0.03]",
              )}
            />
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
        description="Shown above the multi-select choices."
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
        description="Require at least one selected option."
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
  const [value, setValue] = useState<string[]>(parseStringArray(defaultValue));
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
      <div className={cn("w-full space-y-3 rounded-lg border p-4", error && "border-red-500")}>
        {options.map((option) => {
          const checked = value.includes(option);
          return (
            <div key={option} className="flex items-center gap-3">
              <Checkbox
                checked={checked}
                id={`${element.id}-${option}`}
                onCheckedChange={(nextChecked) => {
                  const nextValue = nextChecked
                    ? [...value, option]
                    : value.filter((item) => item !== option);
                  const serializedValue = JSON.stringify(nextValue);
                  setValue(nextValue);
                  setError(!MultiSelectFieldformElement.validate(element, serializedValue));
                  submitValue?.(element.id, serializedValue);
                }}
              />
              <Label htmlFor={`${element.id}-${option}`}>{option}</Label>
            </div>
          );
        })}
      </div>
    </FormFieldWrapper>
  );
}
