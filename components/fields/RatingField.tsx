"use client";

import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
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
  PropertySwitchField,
} from "./FieldHelpers";

const type: ElementsType = "RatingField";

const extraAttribute = {
  label: "Rating Field",
  helperText: "Give a rating from 1 to 5.",
  required: false,
  maxStars: 5,
};

type CustomInstance = FormElementInstance & {
  extraAttribute: typeof extraAttribute;
};

export const RatingFieldformElement: FormElement = {
  type,
  construct: (id: string) => ({
    id,
    type,
    extraAttribute: { ...extraAttribute },
  }),
  designerBtn: {
    icon: FaStar,
    label: "Rating field",
  },
  designerComponent: DesignerComponent,
  formComponent: FormComponent,
  propertiesComponent: PropertiesComponent,
  validate: (formElement: FormElementInstance, currentValue: string) => {
    const element = formElement as CustomInstance;
    if (!currentValue) {
      return !element.extraAttribute.required;
    }
    const numericValue = Number(currentValue);
    return (
      Number.isInteger(numericValue) &&
      numericValue >= 1 &&
      numericValue <= element.extraAttribute.maxStars
    );
  },
};

function DesignerComponent({
  elementInstance,
}: {
  elementInstance: FormElementInstance;
}) {
  const element = elementInstance as CustomInstance;
  const { label, helperText, required, maxStars } = element.extraAttribute;

  return (
    <DesignerElementShell
      badge="Rating"
      title={label}
      meta={`${maxStars} stars`}
      helperText={helperText}
      required={required}
      tone="amber"
    >
      <div className="flex gap-2">
        {Array.from({ length: maxStars }).map((_, index) => (
          <Star
            key={index}
            className={cn(
              "h-5 w-5",
              index < 4 ? "fill-amber-300 text-amber-300" : "text-white/20",
            )}
          />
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
            maxStars: Math.min(10, Math.max(3, Number(values.maxStars) || 5)),
          },
        })
      }
    >
      <PropertyInputField
        label="Label"
        description="Shown above the rating control."
        value={values.label}
        onChange={(value) => setValues((current) => ({ ...current, label: value }))}
      />
      <PropertyInputField
        label="Helper Text"
        description="Optional context for the rating."
        value={values.helperText}
        onChange={(value) =>
          setValues((current) => ({ ...current, helperText: value }))
        }
      />
      <PropertyInputField
        label="Max Stars"
        type="number"
        min={3}
        max={10}
        description="Choose how many stars to show, between 3 and 10."
        value={values.maxStars}
        onChange={(value) =>
          setValues((current) => ({
            ...current,
            maxStars: Math.min(10, Math.max(3, Number(value) || 5)),
          }))
        }
      />
      <PropertySwitchField
        label="Required"
        description="Require a rating before submission."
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
  const [value, setValue] = useState(Number(defaultValue) || 0);
  const [error, setError] = useState(false);
  const { label, helperText, required, maxStars } = element.extraAttribute;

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
      <div className={cn("flex flex-wrap gap-2", error && "rounded-lg border border-red-500 p-3")}>
        {Array.from({ length: maxStars }).map((_, index) => {
          const rating = index + 1;
          const selected = rating <= value;
          return (
            <button
              key={rating}
              type="button"
              className="rounded-full border p-2 transition hover:border-amber-300/60"
              onClick={() => {
                const nextValue = rating === value && !required ? 0 : rating;
                setValue(nextValue);
                const serializedValue = nextValue > 0 ? String(nextValue) : "";
                setError(!RatingFieldformElement.validate(element, serializedValue));
                submitValue?.(element.id, serializedValue);
              }}
            >
              <Star
                className={cn(
                  "h-5 w-5",
                  selected ? "fill-amber-300 text-amber-300" : "text-white/20",
                )}
              />
            </button>
          );
        })}
      </div>
    </FormFieldWrapper>
  );
}
