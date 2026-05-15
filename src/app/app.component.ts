import { Component, ViewEncapsulation } from "@angular/core";
import { MultiSelectTreeCheckableSettings } from "@progress/kendo-angular-dropdowns";

@Component({
  selector: "my-app",
  template: `
    <p>Select an item:</p>
    <kendo-multiselecttree
      [checkableSettings]="checkableSettings"
      kendoMultiSelectTreeExpandable
      [kendoMultiSelectTreeHierarchyBinding]="data"
      textField="text"
      valueField="id"
      childrenField="items"
      [tagMapper]="tagMapper"
    >
    </kendo-multiselecttree>
  `,
  encapsulation: ViewEncapsulation.None,
  styles: [
    `
      .k-treeview > ul > li > .k-treeview-top .k-checkbox-wrap,
      .k-treeview > ul > li > .k-treeview-mid .k-checkbox-wrap,
      .k-treeview > ul > li > .k-treeview-bot .k-checkbox-wrap {
        display: none;
      }
    `,
  ],
  standalone: false,
})
export class AppComponent {
  public checkableSettings: MultiSelectTreeCheckableSettings = {
    checkChildren: true,
    checkOnClick: false,
  };

  public data: any[] = [
    {
      text: "Furniture",
      id: 1,
      items: [
        { text: "Tables & Chairs", id: 2 },
        { text: "Sofas", id: 3 },
        { text: "Occasional Furniture", id: 4 },
      ],
    },
    {
      text: "Decor",
      id: 5,
      items: [
        { text: "Bed Linen", id: 6 },
        { text: "Carpets", id: 7 },
      ],
    },
    {
      text: "Test",
      id: 8,
      items: [
        { text: "Test 1", id: 9 },
        { text: "Test 2", id: 10 },
      ],
    },
  ];

  public tagMapper(tags: any[]): any[] {
    return tags.filter((item) => !item.items);
  }
}
