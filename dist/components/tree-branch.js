import Component from '@glimmer/component';
import { fn } from '@ember/helper';
import { setProperties, action } from '@ember/object';
import TreeNode from './tree-node.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { n } from 'decorator-transforms/runtime';

class TreeBranch extends Component {
  updateCheckbox(node) {
    if (this.args.recursiveCheck) {
      if (node.children.length) {
        let isChecked = false;
        let isIndeterminate = false;
        if (node.children.every(x => x.isChecked)) {
          isChecked = true;
        } else if (node.children.some(x => x.isChecked || x.isIndeterminate)) {
          isIndeterminate = true;
        }
        setProperties(node, {
          isChecked,
          isIndeterminate
        });
      }
      if (this.args.updateCheckbox) {
        this.args.updateCheckbox();
      }
    }
  }
  static {
    n(this.prototype, "updateCheckbox", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("<ul class=\"tree-branch\">\n  {{#each @model as |child|}}\n    {{#if child.isVisible}}\n      <li class=\"tree-node\">\n        {{#if (has-block)}}\n          <TreeNode @checkable={{@checkable}} @recursiveCheck={{@recursiveCheck}} @updateCheckbox={{fn this.updateCheckbox child}} @chosenId={{@chosenId}} @onCheck={{@onCheck}} @onContextMenu={{@onContextMenu}} @onSelect={{@onSelect}} @onHover={{@onHover}} @onHoverOut={{@onHoverOut}} @model={{child}}>\n            <:default as |node|>{{yield node}}</:default>\n          </TreeNode>\n\n          {{#if child.isExpanded}}\n            <TreeBranch @checkable={{@checkable}} @recursiveCheck={{@recursiveCheck}} @updateCheckbox={{fn this.updateCheckbox child}} @chosenId={{@chosenId}} @onCheck={{@onCheck}} @onContextMenu={{@onContextMenu}} @onSelect={{@onSelect}} @onHover={{@onHover}} @onHoverOut={{@onHoverOut}} @model={{child.children}}>\n              <:default as |node|>{{yield node}}</:default>\n            </TreeBranch>\n          {{/if}}\n        {{else}}\n          <TreeNode @checkable={{@checkable}} @recursiveCheck={{@recursiveCheck}} @updateCheckbox={{fn this.updateCheckbox child}} @chosenId={{@chosenId}} @onCheck={{@onCheck}} @onContextMenu={{@onContextMenu}} @onSelect={{@onSelect}} @onHover={{@onHover}} @onHoverOut={{@onHoverOut}} @model={{child}}>\n            <:expandedIcon>{{yield to=\"expandedIcon\"}}</:expandedIcon>\n            <:collapsedIcon>{{yield to=\"collapsedIcon\"}}</:collapsedIcon>\n          </TreeNode>\n\n          {{#if child.isExpanded}}\n            <TreeBranch @checkable={{@checkable}} @recursiveCheck={{@recursiveCheck}} @updateCheckbox={{fn this.updateCheckbox child}} @chosenId={{@chosenId}} @onCheck={{@onCheck}} @onContextMenu={{@onContextMenu}} @onSelect={{@onSelect}} @onHover={{@onHover}} @onHoverOut={{@onHoverOut}} @model={{child.children}}>\n              <:expandedIcon>{{yield to=\"expandedIcon\"}}</:expandedIcon>\n              <:collapsedIcon>{{yield to=\"collapsedIcon\"}}</:collapsedIcon>\n            </TreeBranch>\n          {{/if}}\n        {{/if}}\n      </li>\n    {{/if}}\n  {{/each}}\n</ul>", {
      strictMode: true,
      scope: () => ({
        TreeNode,
        fn,
        TreeBranch
      })
    }), this);
  }
}

export { TreeBranch as default };
//# sourceMappingURL=tree-branch.js.map
