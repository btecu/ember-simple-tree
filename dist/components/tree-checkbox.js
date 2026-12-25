import { on } from '@ember/modifier';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var TreeCheckbox = setComponentTemplate(precompileTemplate("<span class=\"tree-checkbox\">\n  <span role=\"button\" {{on \"click\" @toggleCheck}}>\n    {{!-- template-lint-disable no-invalid-role no-nested-interactive --}}\n    <input aria-label=\"Checkbox for {{@model.name}}\" checked={{@model.isChecked}} disabled={{@model.isDisabled}} indeterminate={{@model.isIndeterminate}} role=\"presentation\" type=\"checkbox\" />\n  </span>\n</span>", {
  strictMode: true,
  scope: () => ({
    on
  })
}), templateOnly());

export { TreeCheckbox as default };
//# sourceMappingURL=tree-checkbox.js.map
