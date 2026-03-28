"use client";

import { useEffect, useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import { Paperclip } from "lucide-react";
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

const type: ElementsType = "FileUploadField";

const extraAttribute = {
  label: "File Upload",
  helperText: "Selected file names are captured with the submission.",
  acceptedTypes: ".pdf,.doc,.docx,.png,.jpg,.jpeg",
  multiple: false,
  required: false,
};

type CustomInstance = FormElementInstance & {
  extraAttribute: typeof extraAttribute;
};

export const FileUploadFieldformElement: FormElement = {
  type,
  construct: (id: string) => ({
    id,
    type,
    extraAttribute: { ...extraAttribute },
  }),
  designerBtn: {
    icon: FiUploadCloud,
    label: "File upload",
  },
  designerComponent: DesignerComponent,
  formComponent: FormComponent,
  propertiesComponent: PropertiesComponent,
  validate: (formElement: FormElementInstance, currentValue: string) => {
    const element = formElement as CustomInstance;
    if (!hasValue(currentValue)) {
      return !element.extraAttribute.required;
    }
    return true;
  },
};

function DesignerComponent({
  elementInstance,
}: {
  elementInstance: FormElementInstance;
}) {
  const element = elementInstance as CustomInstance;
  const { label, helperText, required, multiple } = element.extraAttribute;

  return (
    <DesignerElementShell
      badge="File picker"
      title={label}
      meta={multiple ? "Multiple files" : "Single file"}
      helperText={helperText}
      required={required}
      tone="amber"
    >
      <DesignerPreviewInput
        placeholder="Choose files"
        prefix={<Paperclip className="h-4 w-4 text-white/35" />}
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
        description="Shown above the upload control."
        value={values.label}
        onChange={(value) => setValues((current) => ({ ...current, label: value }))}
      />
      <PropertyInputField
        label="Helper Text"
        description="Explain what users should upload."
        value={values.helperText}
        onChange={(value) =>
          setValues((current) => ({ ...current, helperText: value }))
        }
      />
      <PropertyInputField
        label="Accepted Types"
        description="Comma-separated file extensions or mime types."
        value={values.acceptedTypes}
        onChange={(value) =>
          setValues((current) => ({ ...current, acceptedTypes: value }))
        }
      />
      <PropertySwitchField
        label="Allow Multiple"
        description="Let users choose more than one file."
        checked={values.multiple}
        onCheckedChange={(value) =>
          setValues((current) => ({ ...current, multiple: value }))
        }
      />
      <PropertySwitchField
        label="Required"
        description="Require at least one selected file."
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
}: {
  elementInstance: FormElementInstance;
  submitValue?: SubmitType;
  isValid?: boolean;
  defaultValue?: string;
}) {
  const element = elementInstance as CustomInstance;
  const [selectedFiles, setSelectedFiles] = useState("");
  const [error, setError] = useState(false);
  const { label, helperText, acceptedTypes, multiple, required } =
    element.extraAttribute;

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
      <div className="w-full space-y-2">
        <Input
          type="file"
          accept={acceptedTypes}
          multiple={multiple}
          className={cn(error && "border-red-500")}
          onChange={(e) => {
            const files = Array.from(e.target.files ?? []);
            const nextValue = files.map((file) => file.name).join(", ");
            setSelectedFiles(nextValue);
            setError(!FileUploadFieldformElement.validate(element, nextValue));
            submitValue?.(element.id, nextValue);
          }}
        />
        {selectedFiles && (
          <p className="text-sm text-muted-foreground">Selected: {selectedFiles}</p>
        )}
      </div>
    </FormFieldWrapper>
  );
}
