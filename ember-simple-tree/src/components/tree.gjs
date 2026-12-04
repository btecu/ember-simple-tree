import Component from '@glimmer/component';
import { set } from '@ember/object';
import TreeBranch from './tree-branch.gjs';
import { getAncestors, getDescendents } from '../utils/tree.js';
import '../styles/tree.css';

export default class Tree extends Component {
  constructor() {
    super(...arguments);

    // Make sure chosen item is highlighted and expanded-to in the tree
    if (this.args.chosenId !== null && this.args.chosenId !== undefined) {
      let chosen = getDescendents(this.args.model).find((x) => x.id === this.args.chosenId);

      if (chosen) {
        getAncestors(this.args.model, chosen)
          .filter((x) => x.id !== this.args.chosenId)
          .forEach((x) => set(x, 'isExpanded', true));
      }
    }

    // Expand to given depth
    if (this.args.expandDepth) {
      getDescendents(this.args.model, this.args.expandDepth).setEach('isExpanded', true);
    }
  }

  <template>
    <div class="tree">
      {{#if (has-block)}}
        <TreeBranch
          @checkable={{@checkable}}
          @recursiveCheck={{@recursiveCheck}}
          @chosenId={{@chosenId}}
          @onCheck={{@onCheck}}
          @onContextMenu={{@onContextMenu}}
          @onSelect={{@onSelect}}
          @onHover={{@onHover}}
          @onHoverOut={{@onHoverOut}}
          @model={{@model}}
        >
          <:default as |node|>
            {{yield node}}
          </:default>
        </TreeBranch>
      {{else}}
        <TreeBranch
          @checkable={{@checkable}}
          @recursiveCheck={{@recursiveCheck}}
          @chosenId={{@chosenId}}
          @onCheck={{@onCheck}}
          @onContextMenu={{@onContextMenu}}
          @onSelect={{@onSelect}}
          @onHover={{@onHover}}
          @onHoverOut={{@onHoverOut}}
          @model={{@model}}
        >
          <:expandedIcon>
            {{#if (has-block "expandedIcon")}}
              {{yield to="expandedIcon"}}
            {{else}}
              &#x25BC;
            {{/if}}
          </:expandedIcon>
          <:collapsedIcon>
            {{#if (has-block "collapsedIcon")}}
              {{yield to="collapsedIcon"}}
            {{else}}
              &#x25B6;
            {{/if}}
          </:collapsedIcon>
        </TreeBranch>
      {{/if}}
    </div>
  </template>
}
