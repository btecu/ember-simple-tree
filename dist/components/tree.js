import "./../styles/tree.css"
import Component from '@glimmer/component';
import { set } from '@ember/object';
import TreeBranch from './tree-branch.js';
import { getDescendents, getAncestors } from '../utils/tree.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';

;

class Tree extends Component {
  constructor() {
    super(...arguments);
    // Make sure chosen item is highlighted and expanded-to in the tree
    if (this.args.chosenId !== null && this.args.chosenId !== undefined) {
      let chosen = getDescendents(this.args.model).find(x => x.id === this.args.chosenId);
      if (chosen) {
        getAncestors(this.args.model, chosen).filter(x => x.id !== this.args.chosenId).forEach(x => set(x, 'isExpanded', true));
      }
    }
    // Expand to given depth
    if (this.args.expandDepth) {
      getDescendents(this.args.model, this.args.expandDepth).setEach('isExpanded', true);
    }
  }
  static {
    setComponentTemplate(precompileTemplate("<div class=\"tree\">\n  {{#if (has-block)}}\n    <TreeBranch @checkable={{@checkable}} @recursiveCheck={{@recursiveCheck}} @chosenId={{@chosenId}} @onCheck={{@onCheck}} @onContextMenu={{@onContextMenu}} @onSelect={{@onSelect}} @onHover={{@onHover}} @onHoverOut={{@onHoverOut}} @model={{@model}}>\n      <:default as |node|>\n        {{yield node}}\n      </:default>\n    </TreeBranch>\n  {{else}}\n    <TreeBranch @checkable={{@checkable}} @recursiveCheck={{@recursiveCheck}} @chosenId={{@chosenId}} @onCheck={{@onCheck}} @onContextMenu={{@onContextMenu}} @onSelect={{@onSelect}} @onHover={{@onHover}} @onHoverOut={{@onHoverOut}} @model={{@model}}>\n      <:expandedIcon>\n        {{#if (has-block \"expandedIcon\")}}\n          {{yield to=\"expandedIcon\"}}\n        {{else}}\n          &#x25BC;\n        {{/if}}\n      </:expandedIcon>\n      <:collapsedIcon>\n        {{#if (has-block \"collapsedIcon\")}}\n          {{yield to=\"collapsedIcon\"}}\n        {{else}}\n          &#x25B6;\n        {{/if}}\n      </:collapsedIcon>\n    </TreeBranch>\n  {{/if}}\n</div>", {
      strictMode: true,
      scope: () => ({
        TreeBranch
      })
    }), this);
  }
}

export { Tree as default };
//# sourceMappingURL=tree.js.map
