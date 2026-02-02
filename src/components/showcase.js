/**
 * Component Showcase Module
 * Renders all Material Web components organized by category
 */

/**
 * Initialize the component showcase
 * @param {HTMLElement} container - Container element for the showcase
 */
export function initShowcase(container) {
  container.innerHTML = generateShowcaseHTML();
  setupShowcaseInteractions();
}

/**
 * Generate HTML for the complete component showcase
 * @returns {string} HTML string
 */
function generateShowcaseHTML() {
  return `
    <!-- Actions Section -->
    <section class="showcase-section" id="actionsSection">
      <h2>Actions</h2>

      <h3>Buttons</h3>
      <div class="component-group">
        <md-filled-button>Filled</md-filled-button>
        <md-filled-button disabled>Disabled</md-filled-button>
        <md-outlined-button>Outlined</md-outlined-button>
        <md-outlined-button disabled>Disabled</md-outlined-button>
        <md-text-button>Text</md-text-button>
        <md-text-button disabled>Disabled</md-text-button>
        <md-elevated-button>Elevated</md-elevated-button>
        <md-elevated-button disabled>Disabled</md-elevated-button>
        <md-filled-tonal-button>Tonal</md-filled-tonal-button>
        <md-filled-tonal-button disabled>Disabled</md-filled-tonal-button>
      </div>

      <h3>Buttons with Icons</h3>
      <div class="component-group">
        <md-filled-button>
          <md-icon slot="icon">add</md-icon>
          Create
        </md-filled-button>
        <md-outlined-button>
          <md-icon slot="icon">edit</md-icon>
          Edit
        </md-outlined-button>
        <md-text-button>
          <md-icon slot="icon">delete</md-icon>
          Delete
        </md-text-button>
        <md-filled-tonal-button>
          <md-icon slot="icon">save</md-icon>
          Save
        </md-filled-tonal-button>
      </div>

      <h3>FABs (Floating Action Buttons)</h3>
      <div class="component-group">
        <md-fab size="small" aria-label="Small FAB">
          <md-icon slot="icon">add</md-icon>
        </md-fab>
        <md-fab aria-label="Regular FAB">
          <md-icon slot="icon">edit</md-icon>
        </md-fab>
        <md-fab size="large" aria-label="Large FAB">
          <md-icon slot="icon">create</md-icon>
        </md-fab>
        <md-fab variant="primary" aria-label="Primary FAB">
          <md-icon slot="icon">star</md-icon>
        </md-fab>
        <md-fab variant="secondary" aria-label="Secondary FAB">
          <md-icon slot="icon">favorite</md-icon>
        </md-fab>
        <md-fab variant="tertiary" aria-label="Tertiary FAB">
          <md-icon slot="icon">bookmark</md-icon>
        </md-fab>
      </div>

      <h3>Extended FABs</h3>
      <div class="component-group">
        <md-fab variant="primary" label="Create">
          <md-icon slot="icon">add</md-icon>
        </md-fab>
        <md-fab variant="secondary" label="Compose">
          <md-icon slot="icon">edit</md-icon>
        </md-fab>
        <md-fab variant="tertiary" label="Navigate">
          <md-icon slot="icon">navigation</md-icon>
        </md-fab>
      </div>

      <h3>Icon Buttons</h3>
      <div class="component-group">
        <md-icon-button aria-label="Standard icon button">
          <md-icon>settings</md-icon>
        </md-icon-button>
        <md-icon-button disabled aria-label="Disabled icon button">
          <md-icon>settings</md-icon>
        </md-icon-button>
        <md-filled-icon-button aria-label="Filled icon button">
          <md-icon>favorite</md-icon>
        </md-filled-icon-button>
        <md-filled-icon-button disabled aria-label="Disabled filled">
          <md-icon>favorite</md-icon>
        </md-filled-icon-button>
        <md-filled-tonal-icon-button aria-label="Tonal icon button">
          <md-icon>bookmark</md-icon>
        </md-filled-tonal-icon-button>
        <md-filled-tonal-icon-button disabled aria-label="Disabled tonal">
          <md-icon>bookmark</md-icon>
        </md-filled-tonal-icon-button>
        <md-outlined-icon-button aria-label="Outlined icon button">
          <md-icon>share</md-icon>
        </md-outlined-icon-button>
        <md-outlined-icon-button disabled aria-label="Disabled outlined">
          <md-icon>share</md-icon>
        </md-outlined-icon-button>
      </div>

      <h3>Toggle Icon Buttons</h3>
      <div class="component-group">
        <md-icon-button toggle aria-label="Toggle favorite">
          <md-icon>favorite_border</md-icon>
          <md-icon slot="selected">favorite</md-icon>
        </md-icon-button>
        <md-filled-icon-button toggle aria-label="Toggle bookmark">
          <md-icon>bookmark_border</md-icon>
          <md-icon slot="selected">bookmark</md-icon>
        </md-filled-icon-button>
        <md-filled-tonal-icon-button toggle aria-label="Toggle star">
          <md-icon>star_border</md-icon>
          <md-icon slot="selected">star</md-icon>
        </md-filled-tonal-icon-button>
        <md-outlined-icon-button toggle aria-label="Toggle notification">
          <md-icon>notifications_none</md-icon>
          <md-icon slot="selected">notifications</md-icon>
        </md-outlined-icon-button>
      </div>
    </section>

    <!-- Communication Section -->
    <section class="showcase-section" id="communicationSection">
      <h2>Communication</h2>

      <h3>Progress Indicators</h3>
      <div class="progress-demo">
        <div>
          <p style="margin-bottom: 8px; font-size: 0.875rem;">Linear Progress (Determinate 60%)</p>
          <md-linear-progress value="0.6"></md-linear-progress>
        </div>
        <div>
          <p style="margin-bottom: 8px; font-size: 0.875rem;">Linear Progress (Indeterminate)</p>
          <md-linear-progress indeterminate></md-linear-progress>
        </div>
        <div>
          <p style="margin-bottom: 8px; font-size: 0.875rem;">Linear Progress (Buffer)</p>
          <md-linear-progress value="0.4" buffer="0.7"></md-linear-progress>
        </div>
      </div>

      <div class="component-group" style="margin-top: 16px;">
        <div style="text-align: center;">
          <p style="margin-bottom: 8px; font-size: 0.875rem;">Circular (Det. 75%)</p>
          <md-circular-progress value="0.75"></md-circular-progress>
        </div>
        <div style="text-align: center;">
          <p style="margin-bottom: 8px; font-size: 0.875rem;">Circular (Indet.)</p>
          <md-circular-progress indeterminate></md-circular-progress>
        </div>
        <div style="text-align: center;">
          <p style="margin-bottom: 8px; font-size: 0.875rem;">Four Color</p>
          <md-circular-progress indeterminate four-color></md-circular-progress>
        </div>
      </div>
    </section>

    <!-- Containment Section -->
    <section class="showcase-section" id="containmentSection">
      <h2>Containment</h2>

      <h3>Cards</h3>
      <div class="card-demo">
        <div class="demo-card elevated">
          <h4>Elevated Card</h4>
          <p>This card uses elevation shadow for depth.</p>
        </div>
        <div class="demo-card filled">
          <h4>Filled Card</h4>
          <p>This card uses a filled background color.</p>
        </div>
        <div class="demo-card outlined">
          <h4>Outlined Card</h4>
          <p>This card uses an outline border.</p>
        </div>
      </div>

      <h3>Dividers</h3>
      <div style="max-width: 400px; background: var(--md-sys-color-surface); padding: 16px; border-radius: 8px;">
        <p>Content above divider</p>
        <md-divider></md-divider>
        <p style="margin-top: 8px;">Content below full-width divider</p>
        <md-divider inset></md-divider>
        <p style="margin-top: 8px;">Content below inset divider</p>
        <md-divider inset-start></md-divider>
        <p style="margin-top: 8px;">Content below inset-start divider</p>
        <md-divider inset-end></md-divider>
        <p style="margin-top: 8px;">Content below inset-end divider</p>
      </div>

      <h3>Lists</h3>
      <div class="list-demo">
        <md-list>
          <md-list-item>
            <md-icon slot="start">inbox</md-icon>
            <div slot="headline">Inbox</div>
            <div slot="supporting-text">23 new messages</div>
            <md-icon slot="end">chevron_right</md-icon>
          </md-list-item>
          <md-divider></md-divider>
          <md-list-item>
            <md-icon slot="start">send</md-icon>
            <div slot="headline">Sent</div>
            <div slot="supporting-text">12 items</div>
            <md-icon slot="end">chevron_right</md-icon>
          </md-list-item>
          <md-divider></md-divider>
          <md-list-item>
            <md-icon slot="start">drafts</md-icon>
            <div slot="headline">Drafts</div>
            <div slot="supporting-text">3 drafts saved</div>
            <md-icon slot="end">chevron_right</md-icon>
          </md-list-item>
          <md-divider></md-divider>
          <md-list-item disabled>
            <md-icon slot="start">delete</md-icon>
            <div slot="headline">Trash (Disabled)</div>
            <div slot="supporting-text">Empty</div>
          </md-list-item>
        </md-list>
      </div>

      <h3>Three-line List</h3>
      <div class="list-demo">
        <md-list>
          <md-list-item type="button">
            <md-icon slot="start">person</md-icon>
            <div slot="headline">John Doe</div>
            <div slot="supporting-text">Software Engineer at Acme Corp</div>
            <div slot="trailing-supporting-text">2h ago</div>
          </md-list-item>
          <md-divider></md-divider>
          <md-list-item type="button">
            <md-icon slot="start">person</md-icon>
            <div slot="headline">Jane Smith</div>
            <div slot="supporting-text">Product Designer at Design Co</div>
            <div slot="trailing-supporting-text">5h ago</div>
          </md-list-item>
        </md-list>
      </div>
    </section>

    <!-- Navigation Section -->
    <section class="showcase-section" id="navigationSection">
      <h2>Navigation</h2>

      <h3>Tabs (Primary)</h3>
      <div class="tabs-demo">
        <md-tabs>
          <md-primary-tab>
            <md-icon slot="icon">home</md-icon>
            Home
          </md-primary-tab>
          <md-primary-tab>
            <md-icon slot="icon">explore</md-icon>
            Explore
          </md-primary-tab>
          <md-primary-tab>
            <md-icon slot="icon">settings</md-icon>
            Settings
          </md-primary-tab>
          <md-primary-tab disabled>
            <md-icon slot="icon">block</md-icon>
            Disabled
          </md-primary-tab>
        </md-tabs>
      </div>

      <h3>Tabs (Secondary)</h3>
      <div class="tabs-demo" style="margin-top: 16px;">
        <md-tabs>
          <md-secondary-tab>Overview</md-secondary-tab>
          <md-secondary-tab>Specifications</md-secondary-tab>
          <md-secondary-tab>Reviews</md-secondary-tab>
          <md-secondary-tab disabled>Related</md-secondary-tab>
        </md-tabs>
      </div>
    </section>

    <!-- Selection Section -->
    <section class="showcase-section" id="selectionSection">
      <h2>Selection</h2>

      <h3>Checkboxes</h3>
      <div class="selection-demo">
        <div class="selection-row">
          <md-checkbox id="cb1" checked></md-checkbox>
          <label for="cb1">Checked</label>
        </div>
        <div class="selection-row">
          <md-checkbox id="cb2"></md-checkbox>
          <label for="cb2">Unchecked</label>
        </div>
        <div class="selection-row">
          <md-checkbox id="cb3" indeterminate></md-checkbox>
          <label for="cb3">Indeterminate</label>
        </div>
        <div class="selection-row">
          <md-checkbox id="cb4" disabled checked></md-checkbox>
          <label for="cb4">Disabled Checked</label>
        </div>
        <div class="selection-row">
          <md-checkbox id="cb5" disabled></md-checkbox>
          <label for="cb5">Disabled Unchecked</label>
        </div>
      </div>

      <h3>Radio Buttons</h3>
      <div class="selection-demo">
        <div class="selection-row">
          <md-radio id="radio1" name="radio-group" checked></md-radio>
          <label for="radio1">Option 1 (Selected)</label>
        </div>
        <div class="selection-row">
          <md-radio id="radio2" name="radio-group"></md-radio>
          <label for="radio2">Option 2</label>
        </div>
        <div class="selection-row">
          <md-radio id="radio3" name="radio-group"></md-radio>
          <label for="radio3">Option 3</label>
        </div>
        <div class="selection-row">
          <md-radio id="radio4" name="radio-group-disabled" disabled checked></md-radio>
          <label for="radio4">Disabled Selected</label>
        </div>
        <div class="selection-row">
          <md-radio id="radio5" name="radio-group-disabled" disabled></md-radio>
          <label for="radio5">Disabled</label>
        </div>
      </div>

      <h3>Switches</h3>
      <div class="selection-demo">
        <div class="selection-row">
          <md-switch id="switch1" selected></md-switch>
          <label for="switch1">Enabled On</label>
        </div>
        <div class="selection-row">
          <md-switch id="switch2"></md-switch>
          <label for="switch2">Enabled Off</label>
        </div>
        <div class="selection-row">
          <md-switch id="switch3" icons selected></md-switch>
          <label for="switch3">With Icons On</label>
        </div>
        <div class="selection-row">
          <md-switch id="switch4" icons></md-switch>
          <label for="switch4">With Icons Off</label>
        </div>
        <div class="selection-row">
          <md-switch id="switch5" disabled selected></md-switch>
          <label for="switch5">Disabled On</label>
        </div>
        <div class="selection-row">
          <md-switch id="switch6" disabled></md-switch>
          <label for="switch6">Disabled Off</label>
        </div>
      </div>

      <h3>Sliders</h3>
      <div class="slider-demo">
        <div style="margin-bottom: 16px;">
          <label style="display: block; margin-bottom: 8px; font-size: 0.875rem;">Continuous Slider</label>
          <md-slider value="50"></md-slider>
        </div>
        <div style="margin-bottom: 16px;">
          <label style="display: block; margin-bottom: 8px; font-size: 0.875rem;">Discrete Slider (step: 10)</label>
          <md-slider value="30" step="10" ticks></md-slider>
        </div>
        <div style="margin-bottom: 16px;">
          <label style="display: block; margin-bottom: 8px; font-size: 0.875rem;">Range Slider</label>
          <md-slider range value-start="25" value-end="75"></md-slider>
        </div>
        <div>
          <label style="display: block; margin-bottom: 8px; font-size: 0.875rem;">Disabled Slider</label>
          <md-slider value="40" disabled></md-slider>
        </div>
      </div>

      <h3>Chips</h3>
      <h4 style="font-size: 0.875rem; margin: 12px 0 8px; color: var(--md-sys-color-on-surface-variant);">Assist Chips</h4>
      <div class="chip-group">
        <md-assist-chip label="Assist">
          <md-icon slot="icon">event</md-icon>
        </md-assist-chip>
        <md-assist-chip label="Elevated" elevated>
          <md-icon slot="icon">location_on</md-icon>
        </md-assist-chip>
        <md-assist-chip label="Disabled" disabled>
          <md-icon slot="icon">block</md-icon>
        </md-assist-chip>
      </div>

      <h4 style="font-size: 0.875rem; margin: 12px 0 8px; color: var(--md-sys-color-on-surface-variant);">Filter Chips</h4>
      <div class="chip-group">
        <md-filter-chip label="Filter" selected>
          <md-icon slot="icon">check</md-icon>
        </md-filter-chip>
        <md-filter-chip label="Unselected"></md-filter-chip>
        <md-filter-chip label="Elevated" elevated></md-filter-chip>
        <md-filter-chip label="Removable" removable selected></md-filter-chip>
        <md-filter-chip label="Disabled" disabled></md-filter-chip>
      </div>

      <h4 style="font-size: 0.875rem; margin: 12px 0 8px; color: var(--md-sys-color-on-surface-variant);">Input Chips</h4>
      <div class="chip-group">
        <md-input-chip label="Input Chip">
          <md-icon slot="icon">person</md-icon>
        </md-input-chip>
        <md-input-chip label="Removable" remove-only>
        </md-input-chip>
        <md-input-chip label="With Avatar" avatar>
          <img slot="icon" src="https://ui-avatars.com/api/?name=JD&background=6750a4&color=fff" alt="Avatar">
        </md-input-chip>
        <md-input-chip label="Disabled" disabled>
          <md-icon slot="icon">person</md-icon>
        </md-input-chip>
      </div>

      <h4 style="font-size: 0.875rem; margin: 12px 0 8px; color: var(--md-sys-color-on-surface-variant);">Suggestion Chips</h4>
      <div class="chip-group">
        <md-suggestion-chip label="Suggestion"></md-suggestion-chip>
        <md-suggestion-chip label="Elevated" elevated></md-suggestion-chip>
        <md-suggestion-chip label="With Icon">
          <md-icon slot="icon">lightbulb</md-icon>
        </md-suggestion-chip>
        <md-suggestion-chip label="Disabled" disabled></md-suggestion-chip>
      </div>
    </section>

    <!-- Text Input Section -->
    <section class="showcase-section" id="textInputSection">
      <h2>Text Input</h2>

      <h3>Filled Text Fields</h3>
      <div class="text-field-demo">
        <md-filled-text-field label="Label" value="Filled text"></md-filled-text-field>
        <md-filled-text-field label="With placeholder" placeholder="Enter text..."></md-filled-text-field>
        <md-filled-text-field label="With leading icon">
          <md-icon slot="leading-icon">search</md-icon>
        </md-filled-text-field>
        <md-filled-text-field label="With trailing icon" value="Text">
          <md-icon slot="trailing-icon">clear</md-icon>
        </md-filled-text-field>
        <md-filled-text-field label="With supporting text" supporting-text="This is helper text"></md-filled-text-field>
        <md-filled-text-field label="Error state" error error-text="This field has an error" value="Invalid"></md-filled-text-field>
        <md-filled-text-field label="Disabled" disabled value="Disabled text"></md-filled-text-field>
      </div>

      <h3>Outlined Text Fields</h3>
      <div class="text-field-demo">
        <md-outlined-text-field label="Label" value="Outlined text"></md-outlined-text-field>
        <md-outlined-text-field label="With placeholder" placeholder="Enter text..."></md-outlined-text-field>
        <md-outlined-text-field label="With leading icon">
          <md-icon slot="leading-icon">mail</md-icon>
        </md-outlined-text-field>
        <md-outlined-text-field label="With trailing icon" value="Text">
          <md-icon slot="trailing-icon">visibility</md-icon>
        </md-outlined-text-field>
        <md-outlined-text-field label="Password" type="password" value="password123">
          <md-icon slot="trailing-icon">visibility_off</md-icon>
        </md-outlined-text-field>
        <md-outlined-text-field label="Error state" error error-text="Please enter a valid email" value="invalid@"></md-outlined-text-field>
        <md-outlined-text-field label="Disabled" disabled value="Disabled text"></md-outlined-text-field>
      </div>

      <h3>Textarea</h3>
      <div class="text-field-demo">
        <md-filled-text-field label="Filled Textarea" type="textarea" rows="3" value="This is a multiline text field"></md-filled-text-field>
        <md-outlined-text-field label="Outlined Textarea" type="textarea" rows="3" placeholder="Enter multiple lines..."></md-outlined-text-field>
      </div>

      <h3>Select</h3>
      <div class="text-field-demo">
        <md-filled-select label="Filled Select">
          <md-select-option value="1">
            <div slot="headline">Option 1</div>
          </md-select-option>
          <md-select-option value="2">
            <div slot="headline">Option 2</div>
          </md-select-option>
          <md-select-option value="3">
            <div slot="headline">Option 3</div>
          </md-select-option>
        </md-filled-select>
        <md-outlined-select label="Outlined Select">
          <md-select-option value="a">
            <div slot="headline">Choice A</div>
          </md-select-option>
          <md-select-option value="b">
            <div slot="headline">Choice B</div>
          </md-select-option>
          <md-select-option value="c">
            <div slot="headline">Choice C</div>
          </md-select-option>
        </md-outlined-select>
        <md-filled-select label="With Icons">
          <md-select-option value="home">
            <md-icon slot="start">home</md-icon>
            <div slot="headline">Home</div>
          </md-select-option>
          <md-select-option value="work">
            <md-icon slot="start">work</md-icon>
            <div slot="headline">Work</div>
          </md-select-option>
          <md-select-option value="school">
            <md-icon slot="start">school</md-icon>
            <div slot="headline">School</div>
          </md-select-option>
        </md-filled-select>
      </div>
    </section>

    <!-- Dialogs & Menus Section -->
    <section class="showcase-section" id="dialogsSection">
      <h2>Dialogs & Menus</h2>

      <h3>Dialog Trigger</h3>
      <div class="component-group">
        <md-filled-button id="openDialogBtn">Open Dialog</md-filled-button>
      </div>

      <md-dialog id="demoDialog">
        <div slot="headline">Demo Dialog</div>
        <div slot="content">
          <p>This is a demonstration of the Material Design dialog component.</p>
          <p style="margin-top: 8px;">Dialogs inform users about a task and can contain critical information, require decisions, or involve multiple tasks.</p>
        </div>
        <div slot="actions">
          <md-text-button form="demoDialog" value="cancel">Cancel</md-text-button>
          <md-filled-button form="demoDialog" value="confirm">Confirm</md-filled-button>
        </div>
      </md-dialog>

      <h3>Menu</h3>
      <div class="component-group" style="position: relative;">
        <md-filled-button id="menuAnchor">
          Open Menu
          <md-icon slot="icon">arrow_drop_down</md-icon>
        </md-filled-button>
        <md-menu id="demoMenu" anchor="menuAnchor">
          <md-menu-item>
            <md-icon slot="start">content_cut</md-icon>
            <div slot="headline">Cut</div>
            <div slot="trailing-text">Ctrl+X</div>
          </md-menu-item>
          <md-menu-item>
            <md-icon slot="start">content_copy</md-icon>
            <div slot="headline">Copy</div>
            <div slot="trailing-text">Ctrl+C</div>
          </md-menu-item>
          <md-menu-item>
            <md-icon slot="start">content_paste</md-icon>
            <div slot="headline">Paste</div>
            <div slot="trailing-text">Ctrl+V</div>
          </md-menu-item>
          <md-divider></md-divider>
          <md-menu-item>
            <md-icon slot="start">select_all</md-icon>
            <div slot="headline">Select All</div>
            <div slot="trailing-text">Ctrl+A</div>
          </md-menu-item>
        </md-menu>
      </div>
    </section>

    <!-- Color Tokens Display -->
    <section class="showcase-section" id="colorTokensSection">
      <h2>Color Token Preview</h2>
      <p style="margin-bottom: 16px; color: var(--md-sys-color-on-surface-variant);">
        Live preview of the current color system tokens applied to this document.
      </p>

      <div class="component-row">
        <div class="component-card">
          <h4>Primary Colors</h4>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <div class="color-token-preview" style="background: var(--md-sys-color-primary); color: var(--md-sys-color-on-primary);">primary</div>
            <div class="color-token-preview" style="background: var(--md-sys-color-primary-container); color: var(--md-sys-color-on-primary-container);">container</div>
          </div>
        </div>
        <div class="component-card">
          <h4>Secondary Colors</h4>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <div class="color-token-preview" style="background: var(--md-sys-color-secondary); color: var(--md-sys-color-on-secondary);">secondary</div>
            <div class="color-token-preview" style="background: var(--md-sys-color-secondary-container); color: var(--md-sys-color-on-secondary-container);">container</div>
          </div>
        </div>
        <div class="component-card">
          <h4>Tertiary Colors</h4>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <div class="color-token-preview" style="background: var(--md-sys-color-tertiary); color: var(--md-sys-color-on-tertiary);">tertiary</div>
            <div class="color-token-preview" style="background: var(--md-sys-color-tertiary-container); color: var(--md-sys-color-on-tertiary-container);">container</div>
          </div>
        </div>
        <div class="component-card">
          <h4>Error Colors</h4>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <div class="color-token-preview" style="background: var(--md-sys-color-error); color: var(--md-sys-color-on-error);">error</div>
            <div class="color-token-preview" style="background: var(--md-sys-color-error-container); color: var(--md-sys-color-on-error-container);">container</div>
          </div>
        </div>
      </div>

      <div class="component-row" style="margin-top: 16px;">
        <div class="component-card">
          <h4>Surface Colors</h4>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <div class="color-token-preview" style="background: var(--md-sys-color-surface); color: var(--md-sys-color-on-surface); border: 1px solid var(--md-sys-color-outline);">surface</div>
            <div class="color-token-preview" style="background: var(--md-sys-color-surface-variant); color: var(--md-sys-color-on-surface-variant);">variant</div>
            <div class="color-token-preview" style="background: var(--md-sys-color-background); color: var(--md-sys-color-on-background); border: 1px solid var(--md-sys-color-outline);">background</div>
          </div>
        </div>
        <div class="component-card">
          <h4>Outline Colors</h4>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <div class="color-token-preview" style="background: var(--md-sys-color-outline); color: white;">outline</div>
            <div class="color-token-preview" style="background: var(--md-sys-color-outline-variant); color: var(--md-sys-color-on-surface);">variant</div>
          </div>
        </div>
        <div class="component-card">
          <h4>Inverse Colors</h4>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <div class="color-token-preview" style="background: var(--md-sys-color-inverse-surface); color: var(--md-sys-color-inverse-on-surface);">inverse-surface</div>
            <div class="color-token-preview" style="background: var(--md-sys-color-inverse-primary); color: var(--md-sys-color-on-primary);">inverse-primary</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

/**
 * Setup showcase interactions (dialogs, menus, etc.)
 */
function setupShowcaseInteractions() {
  // Dialog interaction
  const openDialogBtn = document.getElementById('openDialogBtn');
  const demoDialog = document.getElementById('demoDialog');
  if (openDialogBtn && demoDialog) {
    openDialogBtn.addEventListener('click', () => {
      demoDialog.show();
    });
  }

  // Menu interaction
  const menuAnchor = document.getElementById('menuAnchor');
  const demoMenu = document.getElementById('demoMenu');
  if (menuAnchor && demoMenu) {
    menuAnchor.addEventListener('click', () => {
      demoMenu.open = !demoMenu.open;
    });
  }
}

// Add CSS for color token preview
const style = document.createElement('style');
style.textContent = `
  .color-token-preview {
    padding: 8px 12px;
    border-radius: 8px;
    font-size: 0.75rem;
    font-weight: 500;
    text-align: center;
    min-width: 60px;
  }
`;
document.head.appendChild(style);
