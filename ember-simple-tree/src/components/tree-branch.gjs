import Component from '@glimmer/component';
import { fn } from '@ember/helper';
import { action, setProperties } from '@ember/object';
import TreeNode from './tree-node.gjs';

export default class TreeBranch extends Component {
  @action
  updateCheckbox(node) {
    if (this.args.recursiveCheck) {
      if (node.children.length) {
        let isChecked = false;
        let isIndeterminate = false;

        if (node.children.every((x) => x.isChecked)) {
          isChecked = true;
        } else if (node.children.some((x) => x.isChecked || x.isIndeterminate)) {
          isIndeterminate = true;
        }

        setProperties(node, { isChecked, isIndeterminate });
      }

      if (this.args.updateCheckbox) {
        this.args.updateCheckbox();
      }
    }
  }

  <template>
    <ul class="tree-branch">
      {{#each @model as |child|}}
        {{#if child.isVisible}}
          <li class="tree-node">
            {{#if (has-block)}}
              <TreeNode
                @checkable={{@checkable}}
                @recursiveCheck={{@recursiveCheck}}
                @updateCheckbox={{fn this.updateCheckbox child}}
                @chosenId={{@chosenId}}
                @onCheck={{@onCheck}}
                @onContextMenu={{@onContextMenu}}
                @onSelect={{@onSelect}}
                @onHover={{@onHover}}
                @onHoverOut={{@onHoverOut}}
                @model={{child}}
              >
                <:default as |node|>{{yield node}}</:default>
              </TreeNode>

              {{#if child.isExpanded}}
                <TreeBranch
                  @checkable={{@checkable}}
                  @recursiveCheck={{@recursiveCheck}}
                  @updateCheckbox={{fn this.updateCheckbox child}}
                  @chosenId={{@chosenId}}
                  @onCheck={{@onCheck}}
                  @onContextMenu={{@onContextMenu}}
                  @onSelect={{@onSelect}}
                  @onHover={{@onHover}}
                  @onHoverOut={{@onHoverOut}}
                  @model={{child.children}}
                >
                  <:default as |node|>{{yield node}}</:default>
                </TreeBranch>
              {{/if}}
            {{else}}
              <TreeNode
                @checkable={{@checkable}}
                @recursiveCheck={{@recursiveCheck}}
                @updateCheckbox={{fn this.updateCheckbox child}}
                @chosenId={{@chosenId}}
                @onCheck={{@onCheck}}
                @onContextMenu={{@onContextMenu}}
                @onSelect={{@onSelect}}
                @onHover={{@onHover}}
                @onHoverOut={{@onHoverOut}}
                @model={{child}}
              >
                <:expandedIcon>{{yield to="expandedIcon"}}</:expandedIcon>
                <:collapsedIcon>{{yield to="collapsedIcon"}}</:collapsedIcon>
              </TreeNode>

              {{#if child.isExpanded}}
                <TreeBranch
                  @checkable={{@checkable}}
                  @recursiveCheck={{@recursiveCheck}}
                  @updateCheckbox={{fn this.updateCheckbox child}}
                  @chosenId={{@chosenId}}
                  @onCheck={{@onCheck}}
                  @onContextMenu={{@onContextMenu}}
                  @onSelect={{@onSelect}}
                  @onHover={{@onHover}}
                  @onHoverOut={{@onHoverOut}}
                  @model={{child.children}}
                >
                  <:expandedIcon>{{yield to="expandedIcon"}}</:expandedIcon>
                  <:collapsedIcon>{{yield to="collapsedIcon"}}</:collapsedIcon>
                </TreeBranch>
              {{/if}}
            {{/if}}
          </li>
        {{/if}}
      {{/each}}
    </ul>
  </template>
}
