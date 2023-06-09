export interface Tree {
  label: string;
  value: number;
  data: number;
  selectable: boolean;
  expanded: boolean;
  children: {
    label: string;
    value: number;
    selectable: boolean;
  }[];
}


export interface TreeMinor {
  label: string;
  value: any;
  data: any;
  selectable: boolean;
}
