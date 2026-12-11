import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AlertCircle,
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  File,
  Folder,
  Info,
  Loader2,
  Lock,
  LogOut,
  Menu as MenuIcon,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Settings,
  Star,
  Trash2,
  Upload,
  User,
  Users,
  X,
} from "lucide-react";

import { IconTile, Page, Section } from "./_specimens";

const meta = {
  title: "Foundations/Icons",
  tags: ["autodocs"],
  parameters: {
    previewTabs: { canvas: { hidden: true } },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const ICONS: [string, typeof Search][] = [
  ["ArrowUp", ArrowUp],
  ["ArrowDown", ArrowDown],
  ["ArrowLeft", ArrowLeft],
  ["ArrowRight", ArrowRight],
  ["ChevronUp", ChevronUp],
  ["ChevronDown", ChevronDown],
  ["ChevronLeft", ChevronLeft],
  ["ChevronRight", ChevronRight],
  ["Check", Check],
  ["CheckCircle2", CheckCircle2],
  ["X", X],
  ["Plus", Plus],
  ["Search", Search],
  ["Pencil", Pencil],
  ["Trash2", Trash2],
  ["Copy", Copy],
  ["Download", Download],
  ["Upload", Upload],
  ["ExternalLink", ExternalLink],
  ["Settings", Settings],
  ["User", User],
  ["Users", Users],
  ["Folder", Folder],
  ["File", File],
  ["Star", Star],
  ["Bell", Bell],
  ["Lock", Lock],
  ["Clock", Clock],
  ["Calendar", Calendar],
  ["Info", Info],
  ["AlertCircle", AlertCircle],
  ["AlertTriangle", AlertTriangle],
  ["Eye", Eye],
  ["EyeOff", EyeOff],
  ["MenuIcon", MenuIcon],
  ["MoreHorizontal", MoreHorizontal],
  ["LogOut", LogOut],
  ["Loader2", Loader2],
];

export const Icons: Story = {
  render: () => (
    <Page
      title="Icons"
      intro={
        <>
          Icons come from{" "}
          <code className="font-mono">@shcallaway/gui/icons</code> (a re-export
          of <code className="font-mono">lucide-react</code>). Any lucide icon
          is available — the grid below is a curated starter set. They drop
          straight into the icon slots on Button and DropdownMenu.
        </>
      }
    >
      <Section title="Curated set" count={ICONS.length}>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
          {ICONS.map(([name, Icon]) => (
            <IconTile key={name} name={name}>
              <Icon />
            </IconTile>
          ))}
        </div>
      </Section>
    </Page>
  ),
};
