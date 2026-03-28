import React from "react";
import SidebarBtnElement from "./SidebarBtnElement";
import { FormElement, FormElements } from "./FormElements";
import {
  Boxes,
  LayoutPanelTop,
  ListChecks,
  Sparkles,
} from "lucide-react";

const layoutElements = [
  FormElements.TitleField,
  FormElements.SubTitleField,
  FormElements.ParagraphField,
  FormElements.SeparatorField,
  FormElements.SpacerField,
];

const formElements = [
  FormElements.TextField,
  FormElements.EmailField,
  FormElements.PhoneField,
  FormElements.PasswordField,
  FormElements.UrlField,
  FormElements.NumberField,
  FormElements.TextAreaField,
  FormElements.AddressField,
];

const choiceElements = [
  FormElements.DateField,
  FormElements.TimeField,
  FormElements.SelectField,
  FormElements.RadioField,
  FormElements.MultiSelectField,
  FormElements.CheckboxField,
];

const advancedElements = [
  FormElements.FileUploadField,
  FormElements.RatingField,
];

function FormElementSidebar() {
  return (
    <div className="space-y-5">
      <BuilderElementSection
        icon={<LayoutPanelTop className="h-4 w-4 text-fuchsia-200" />}
        title="Layout elements"
        description="Structure the flow of the form."
        elements={layoutElements}
      />
      <BuilderElementSection
        icon={<Boxes className="h-4 w-4 text-cyan-200" />}
        title="Input elements"
        description="Capture text, links, contact details, and structured responses."
        elements={formElements}
      />
      <BuilderElementSection
        icon={<ListChecks className="h-4 w-4 text-emerald-200" />}
        title="Choice elements"
        description="Offer single-choice, multi-choice, and scheduling inputs."
        elements={choiceElements}
      />
      <BuilderElementSection
        icon={<Sparkles className="h-4 w-4 text-amber-200" />}
        title="Advanced elements"
        description="Collect files and satisfaction signals with richer controls."
        elements={advancedElements}
      />
    </div>
  );
}

function BuilderElementSection({
  icon,
  title,
  description,
  elements,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  elements: FormElement[];
}) {
  return (
    <section className="rounded-[24px] border border-white/10 bg-black/20 p-4">
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
          {icon}
        </div>
        <div>
          <h3 className="font-medium text-white">{title}</h3>
          <p className="text-sm leading-6 text-white/50">{description}</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {elements.map((element) => (
          <SidebarBtnElement key={element.type} formElement={element} />
        ))}
      </div>
    </section>
  );
}

export default FormElementSidebar;
