"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { AiOutlineClose } from "react-icons/ai";

export function FormFieldWrapper({
  label,
  required,
  helperText,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  helperText?: string;
  error?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex w-full flex-col items-start gap-1">
      <Label
        className={cn("text-md flex gap-1 font-medium", error && "text-red-500")}
      >
        {label}
        {required && <span>*</span>}
      </Label>
      {children}
      {helperText && (
        <p className={cn("mt-1 text-sm font-medium", error && "text-red-500")}>
          {helperText}
        </p>
      )}
    </div>
  );
}

export function PropertiesPanel({
  children,
  onSave,
}: {
  children: ReactNode;
  onSave: () => void;
}) {
  return (
    <div className="space-y-3">
      {children}
      <Button type="button" className="w-full" onClick={onSave}>
        Save
      </Button>
    </div>
  );
}

export function PropertyInputField({
  label,
  description,
  value,
  onChange,
  placeholder,
  type = "text",
  min,
  max,
}: {
  label: string;
  description?: string;
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  min?: number;
  max?: number;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Input
        type={type}
        value={value}
        placeholder={placeholder}
        min={min}
        max={max}
        onChange={(e) => onChange(e.target.value)}
      />
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
    </div>
  );
}

export function PropertySwitchField({
  label,
  description,
  checked,
  onCheckedChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onCheckedChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border p-3 shadow-lg">
      <div className="space-y-1">
        <Label>{label}</Label>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}

export function PropertyOptionsEditor({
  options,
  onChange,
}: {
  options: string[];
  onChange: (options: string[]) => void;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label>Options</Label>
        <Button
          type="button"
          variant="outline"
          className="gap-2"
          onClick={() => onChange([...options, `Option ${options.length + 1}`])}
        >
          Add
        </Button>
      </div>
      <div className="flex flex-col gap-2">
        {options.map((option, index) => (
          <div key={`${option}-${index}`} className="flex items-center gap-2">
            <Input
              value={option}
              onChange={(e) => {
                const nextOptions = [...options];
                nextOptions[index] = e.target.value;
                onChange(nextOptions);
              }}
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => {
                const nextOptions = [...options];
                nextOptions.splice(index, 1);
                onChange(nextOptions);
              }}
            >
              <AiOutlineClose className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        Add the choices users can pick from.
      </p>
    </div>
  );
}

export function ChoiceRow({
  checked,
  label,
  description,
}: {
  checked: boolean;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-lg border p-3">
      <Checkbox checked={checked} />
      <div className="space-y-1">
        <p className="text-sm font-medium">{label}</p>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
    </div>
  );
}

export function normalizeOptions(options: string[]) {
  return options.map((option) => option.trim()).filter(Boolean);
}

export function parseStringArray(value?: string) {
  if (!value) {
    return [] as string[];
  }

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function parseObjectValue<T>(value: string | undefined, fallback: T) {
  if (!value) {
    return fallback;
  }

  try {
    return { ...fallback, ...JSON.parse(value) } as T;
  } catch {
    return fallback;
  }
}

export function hasValue(value: string) {
  return value.trim().length > 0;
}
