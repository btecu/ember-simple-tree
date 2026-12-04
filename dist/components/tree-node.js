import Component from '@glimmer/component';
import { hash, concat } from '@ember/helper';
import { on } from '@ember/modifier';
import { action, set, setProperties } from '@ember/object';
import TreeCheckbox from './tree-checkbox.js';
import TreeToggle from './tree-toggle.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { n } from 'decorator-transforms/runtime';

class TreeNode extends Component {
  get isChosen() {
    return this.args.model.id === this.args.chosenId;
  }
  click() {
    if (this.args.onSelect && !this.args.model.isDisabled) {
      let wasChecked = this.args.model.isChecked;
      this.args.onSelect(this.args.model);
      let {
        isChecked
      } = this.args.model;
      if (isChecked !== wasChecked && this.args.recursiveCheck) {
        this.setChildCheckboxesRecursively(this.args.model, isChecked);
        this.args.updateCheckbox();
      }
    }
  }
  static {
    n(this.prototype, "click", [action]);
  }
  contextMenu(event) {
    if (this.args.onContextMenu) {
      event.preventDefault();
      this.args.onContextMenu(this.args.model);
    }
  }
  static {
    n(this.prototype, "contextMenu", [action]);
  }
  mouseEnter() {
    if (!this.args.model.isDisabled) {
      set(this.args.model, 'isSelected', true);
    }
    if (this.args.onHover) {
      this.args.onHover(this.args.model);
    }
  }
  static {
    n(this.prototype, "mouseEnter", [action]);
  }
  mouseLeave() {
    set(this.args.model, 'isSelected', false);
    if (this.args.onHoverOut) {
      this.args.onHoverOut(this.args.model);
    }
  }
  static {
    n(this.prototype, "mouseLeave", [action]);
  }
  toggleCheck(event) {
    event.stopPropagation();
    if (!this.args.model.isDisabled) {
      let isChecked = set(this.args.model, 'isChecked', !this.args.model.isChecked);
      if (this.args.recursiveCheck) {
        this.setChildCheckboxesRecursively(this.args.model, isChecked);
        this.args.updateCheckbox();
      }
      if (this.args.onCheck) {
        this.args.onCheck(this.args.model);
      }
    }
  }
  static {
    n(this.prototype, "toggleCheck", [action]);
  }
  toggleExpand(event) {
    event.stopPropagation();
    set(this.args.model, 'isExpanded', !this.args.model.isExpanded);
  }
  static {
    n(this.prototype, "toggleExpand", [action]);
  }
  setChildCheckboxesRecursively(node, isChecked) {
    for (let child of node.children) {
      setProperties(child, {
        isChecked,
        isIndeterminate: false
      });
      this.setChildCheckboxesRecursively(child, isChecked);
    }
  }
  static {
    setComponentTemplate(precompileTemplate("<div class={{concat (if @model.isDisabled \"tree-disabled \") (if @model.isSelected \"tree-highlight \") (if this.isChosen \"tree-chosen \") (if @model.children.length \"tree-children\")}} role=\"button\" {{on \"click\" this.click}} {{on \"contextmenu\" this.contextMenu}} {{on \"mouseenter\" this.mouseEnter}} {{on \"mouseleave\" this.mouseLeave}}>\n  {{#if (has-block)}}\n    {{yield (hash model=@model toggleExpand=this.toggleExpand toggleCheck=this.toggleCheck Toggle=(component TreeToggle model=@model toggleExpand=this.toggleExpand) Checkbox=(component TreeCheckbox model=@model toggleCheck=this.toggleCheck))}}\n  {{else}}\n    <TreeToggle role=\"presentation\" @model={{@model}} @toggleExpand={{this.toggleExpand}}>\n      <:expandedIcon>{{yield to=\"expandedIcon\"}}</:expandedIcon>\n      <:collapsedIcon>{{yield to=\"collapsedIcon\"}}</:collapsedIcon>\n    </TreeToggle>\n\n    {{#if @checkable}}\n      <TreeCheckbox role=\"presentation\" @model={{@model}} @toggleCheck={{this.toggleCheck}} />\n    {{/if}}\n    <span class=\"tree-label\">\n      {{@model.name}}\n    </span>\n  {{/if}}\n</div>", {
      strictMode: true,
      scope: () => ({
        concat,
        on,
        hash,
        TreeToggle,
        TreeCheckbox
      })
    }), this);
  }
}

export { TreeNode as default };
//# sourceMappingURL=tree-node.js.map
