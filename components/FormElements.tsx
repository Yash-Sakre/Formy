import { AddressFieldformElement } from "./fields/AddressField";
import { CheckboxFieldformElement } from "./fields/CheckboxField";
import { DateFieldformElement } from "./fields/DateField";
import { EmailFieldformElement } from "./fields/EmailField";
import { FileUploadFieldformElement } from "./fields/FileUploadField";
import { MultiSelectFieldformElement } from "./fields/MultiSelectField";
import { NumberFieldformElement } from "./fields/NumberField";
import { ParagraphFieldformElement } from "./fields/ParagraphField";
import { PasswordFieldformElement } from "./fields/PasswordField";
import { PhoneFieldformElement } from "./fields/PhoneField";
import { RadioFieldformElement } from "./fields/RadioField";
import { RatingFieldformElement } from "./fields/RatingField";
import { SelectFieldformElement } from "./fields/SelectField";
import { SeparatorFieldformElement } from "./fields/SeparatorField";
import { SpacerFieldformElement } from "./fields/SpacerField";
import { SubTitleFieldformElement } from "./fields/SubTitleField";
import { TextAreaFieldformElement } from "./fields/TextAreaField";
import { TextFieldformElement } from "./fields/TextField";
import { TimeFieldformElement } from "./fields/TimeField";
import { TitleFieldformElement } from "./fields/TitleField";
import { UrlFieldformElement } from "./fields/UrlField";

export type ElementsType =
  | "TextField"
  | "EmailField"
  | "PhoneField"
  | "PasswordField"
  | "UrlField"
  | "TitleField"
  | "SubTitleField"
  | "ParagraphField"
  | "SeparatorField"
  | "SpacerField"
  | "NumberField"
  | "TextAreaField"
  | "DateField"
  | "TimeField"
  | "SelectField"
  | "RadioField"
  | "MultiSelectField"
  | "CheckboxField"
  | "FileUploadField"
  | "RatingField"
  | "AddressField";

export type SubmitType = (key: string, value: string) => void;

export type FormElement = {
  type: ElementsType;

  construct: (id: string) => FormElementInstance;

  designerBtn: {
    icon: React.ElementType;
    label: string;
  };

  designerComponent: React.FC<{
    elementInstance: FormElementInstance;
  }>;
  formComponent: React.FC<{
    elementInstance: FormElementInstance;
    submitValue?: SubmitType;
    isValid?: boolean;
    defaultValue?: string;
  }>;
  propertiesComponent: React.FC<{
    elementInstance: FormElementInstance;
  }>;

  validate: (formElement: FormElementInstance, currentValue: string) => boolean;
};

export interface FormElementInstance {
  type: ElementsType;
  id: string;
  extraAttribute?: Record<string, unknown>;
}

type FormElementsType = {
  [key in ElementsType]: FormElement;
};

export const FormElements: FormElementsType = {
  TextField: TextFieldformElement,
  EmailField: EmailFieldformElement,
  PhoneField: PhoneFieldformElement,
  PasswordField: PasswordFieldformElement,
  UrlField: UrlFieldformElement,
  TitleField: TitleFieldformElement,
  SubTitleField: SubTitleFieldformElement,
  ParagraphField: ParagraphFieldformElement,
  SeparatorField: SeparatorFieldformElement,
  SpacerField: SpacerFieldformElement,
  NumberField: NumberFieldformElement,
  TextAreaField: TextAreaFieldformElement,
  DateField: DateFieldformElement,
  TimeField: TimeFieldformElement,
  SelectField: SelectFieldformElement,
  RadioField: RadioFieldformElement,
  MultiSelectField: MultiSelectFieldformElement,
  CheckboxField: CheckboxFieldformElement,
  FileUploadField: FileUploadFieldformElement,
  RatingField: RatingFieldformElement,
  AddressField: AddressFieldformElement,
};
