// Canonical icon set for @shcallaway/gui, imported from a dedicated subpath:
//
//   import { Search, Trash2 } from "@shcallaway/gui/icons";
//
// These drop straight into the `[&_svg]:size-4` slots on Button, DropdownMenu,
// etc. lucide-react stays external in the build, so consumers' bundlers
// tree-shake down to only the icons they use.
export * from "lucide-react";
