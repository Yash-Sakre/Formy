"use client";

import { useEffect, useState } from "react";
import { FaRegAddressCard } from "react-icons/fa";
import { MapPin } from "lucide-react";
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
  parseObjectValue,
} from "./FieldHelpers";

const type: ElementsType = "AddressField";

const extraAttribute = {
  label: "Address Field",
  helperText: "Enter the full mailing address.",
  required: false,
};

const emptyAddress = {
  street: "",
  city: "",
  state: "",
  postalCode: "",
  country: "",
};

type AddressValue = typeof emptyAddress;

type CustomInstance = FormElementInstance & {
  extraAttribute: typeof extraAttribute;
};

function validateAddress(formElement: FormElementInstance, currentValue: string) {
  const element = formElement as CustomInstance;
  const value = parseObjectValue<AddressValue>(currentValue, emptyAddress);
  const requiredKeys: Array<keyof AddressValue> = ["street", "city", "state", "postalCode"];
  const hasAnyValue = Object.values(value).some((item) => item.trim().length > 0);

  if (!hasAnyValue) {
    return !element.extraAttribute.required;
  }

  return requiredKeys.every((key) => value[key].trim().length > 0);
}

export const AddressFieldformElement: FormElement = {
  type,
  construct: (id: string) => ({
    id,
    type,
    extraAttribute: { ...extraAttribute },
  }),
  designerBtn: {
    icon: FaRegAddressCard,
    label: "Address field",
  },
  designerComponent: DesignerComponent,
  formComponent: FormComponent,
  propertiesComponent: PropertiesComponent,
  validate: validateAddress,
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
      badge="Address"
      title={label}
      helperText={helperText}
      required={required}
      tone="cyan"
    >
      <div className="space-y-2">
        <DesignerPreviewInput
          placeholder="Street address"
          prefix={<MapPin className="h-4 w-4 text-white/35" />}
        />
        <div className="grid grid-cols-2 gap-2">
          <DesignerPreviewInput placeholder="City" />
          <DesignerPreviewInput placeholder="State" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <DesignerPreviewInput placeholder="Postal code" />
          <DesignerPreviewInput placeholder="Country" />
        </div>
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
        updateElement(element.id, { ...element, extraAttribute: values })
      }
    >
      <PropertyInputField
        label="Label"
        description="Shown above the address inputs."
        value={values.label}
        onChange={(value) => setValues((current) => ({ ...current, label: value }))}
      />
      <PropertyInputField
        label="Helper Text"
        description="Explain what address users should provide."
        value={values.helperText}
        onChange={(value) =>
          setValues((current) => ({ ...current, helperText: value }))
        }
      />
      <PropertySwitchField
        label="Required"
        description="Require a complete address."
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
  const [value, setValue] = useState<AddressValue>(
    parseObjectValue<AddressValue>(defaultValue, emptyAddress),
  );
  const [error, setError] = useState(false);
  const { label, helperText, required } = element.extraAttribute;

  useEffect(() => {
    setError(isValid === true);
  }, [isValid]);

  const updateAddressValue = (key: keyof AddressValue, next: string) => {
    const nextValue = { ...value, [key]: next };
    const serializedValue = JSON.stringify(nextValue);
    setValue(nextValue);
    setError(!AddressFieldformElement.validate(element, serializedValue));
    submitValue?.(element.id, serializedValue);
  };

  return (
    <FormFieldWrapper
      label={label}
      helperText={helperText}
      required={required}
      error={error}
    >
      <div className={cn("grid w-full gap-3", error && "rounded-lg border border-red-500 p-3")}>
        <Input
          placeholder="Street address"
          value={value.street}
          onChange={(e) => updateAddressValue("street", e.target.value)}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            placeholder="City"
            value={value.city}
            onChange={(e) => updateAddressValue("city", e.target.value)}
          />
          <Input
            placeholder="State"
            value={value.state}
            onChange={(e) => updateAddressValue("state", e.target.value)}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            placeholder="Postal code"
            value={value.postalCode}
            onChange={(e) => updateAddressValue("postalCode", e.target.value)}
          />
          <Input
            placeholder="Country"
            value={value.country}
            onChange={(e) => updateAddressValue("country", e.target.value)}
          />
        </div>
      </div>
    </FormFieldWrapper>
  );
}
