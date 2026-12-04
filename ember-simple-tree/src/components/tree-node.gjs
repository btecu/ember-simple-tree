import Component from '@glimmer/component';
import { concat, hash } from '@ember/helper';
import { on } from '@ember/modifier';
import { action, set, setProperties } from '@ember/object';
import TreeCheckbox from './tree-checkbox.gjs';
import TreeToggle from './tree-toggle.gjs';

export default class TreeNode extends Component {
  get isChosen() {
    return this.args.model.id === this.args.chosenId;
  }

  @action
  click() {
    if (this.args.onSelect && !this.args.model.isDisabled) {
      let wasChecked = this.args.model.isChecked;

      this.args.onSelect(this.args.model);

      let { isChecked } = this.args.model;

      if (isChecked !== wasChecked && this.args.recursiveCheck) {
        this.setChildCheckboxesRecursively(this.args.model, isChecked);
        this.args.updateCheckbox();
      }
    }
  }

  @action
  contextMenu(event) {
    if (this.args.onContextMenu) {
      event.preventDefault();
      this.args.onContextMenu(this.args.model);
    }
  }

  @action
  mouseEnter() {
    if (!this.args.model.isDisabled) {
      set(this.args.model, 'isSelected', true);
    }

    if (this.args.onHover) {
      this.args.onHover(this.args.model);
    }
  }

  @action
  mouseLeave() {
    set(this.args.model, 'isSelected', false);

    if (this.args.onHoverOut) {
      this.args.onHoverOut(this.args.model);
    }
  }

  @action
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

  @action
  toggleExpand(event) {
    event.stopPropagation();
    set(this.args.model, 'isExpanded', !this.args.model.isExpanded);
  }

  setChildCheckboxesRecursively(node, isChecked) {
    for (let child of node.children) {
      setProperties(child, {
        isChecked,
        isIndeterminate: false,
      });

      this.setChildCheckboxesRecursively(child, isChecked);
    }
  }

  <template>
    <div
      class={{concat
        (if @model.isDisabled "tree-disabled ")
        (if @model.isSelected "tree-highlight ")
        (if this.isChosen "tree-chosen ")
        (if @model.children.length "tree-children")
      }}
      role="button"
      {{on "click" this.click}}
      {{on "contextmenu" this.contextMenu}}
      {{on "mouseenter" this.mouseEnter}}
      {{on "mouseleave" this.mouseLeave}}
    >
      {{#if (has-block)}}
        {{yield
          (hash
            model=@model
            toggleExpand=this.toggleExpand
            toggleCheck=this.toggleCheck
            Toggle=(component TreeToggle model=@model toggleExpand=this.toggleExpand)
            Checkbox=(component TreeCheckbox model=@model toggleCheck=this.toggleCheck)
          )
        }}
      {{else}}
        <TreeToggle role="presentation" @model={{@model}} @toggleExpand={{this.toggleExpand}}>
          <:expandedIcon>{{yield to="expandedIcon"}}</:expandedIcon>
          <:collapsedIcon>{{yield to="collapsedIcon"}}</:collapsedIcon>
        </TreeToggle>

        {{#if @checkable}}
          <TreeCheckbox role="presentation" @model={{@model}} @toggleCheck={{this.toggleCheck}} />
        {{/if}}
        <span class="tree-label">
          {{@model.name}}
        </span>
      {{/if}}
    </div>
  </template>
}
