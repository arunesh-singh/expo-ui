import {
  Button,
  Host,
  Label,
  List,
  Picker,
  Section,
  Text,
  Toggle,
} from "@expo/ui/swift-ui";
import {
  animation,
  Animation,
  environment,
  foregroundStyle,
  type ListStyle,
  listStyle,
  pickerStyle,
  refreshable,
  tag,
} from "@expo/ui/swift-ui/modifiers";
import { Link, useRouter } from "expo-router";
import type { SFSymbol } from "expo-symbols";
import * as React from "react";

type ListItem = {
  id: string;
  title: string;
  icon: SFSymbol;
};

const INITIAL_ITEMS: ListItem[] = [
  { id: "1", title: "Sun", icon: "sun.max.fill" },
  { id: "2", title: "Moon", icon: "moon.fill" },
  { id: "3", title: "Star", icon: "star.fill" },
  { id: "4", title: "Cloud", icon: "cloud.fill" },
  { id: "5", title: "Rain", icon: "cloud.rain.fill" },
];

const LIST_STYLES: ListStyle[] = [
  "automatic",
  "plain",
  "inset",
  "insetGrouped",
  "grouped",
  "sidebar",
];

export default function HomeScreen() {
  const [items, setItems] = React.useState<ListItem[]>(INITIAL_ITEMS);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  const [editMode, setEditMode] = React.useState(false);
  const [listStyleIndex, setListStyleIndex] = React.useState(0);

  const handleDelete = (indices: number[]) => {
    setItems((prev) => prev.filter((_, i) => !indices.includes(i)));
  };

  const handleMove = (sourceIndices: number[], destination: number) => {
    setItems((prev) => {
      const newItems = [...prev];
      const [removed] = newItems.splice(sourceIndices[0], 1);
      const adjustedDest =
        sourceIndices[0] < destination ? destination - 1 : destination;
      newItems.splice(adjustedDest, 0, removed);
      return newItems;
    });
  };

  const handleRefresh = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setItems(INITIAL_ITEMS);
  };

  const resetItems = () => setItems(INITIAL_ITEMS);
  const clearSelection = () => setSelectedIds([]);

  const router = useRouter();

  return (
    <Host style={{ flex: 1 }}>
      <List
        selection={selectedIds}
        onSelectionChange={(ids) =>
          setSelectedIds(ids.map((id) => id.toString()))
        }
        modifiers={[
          listStyle(LIST_STYLES[listStyleIndex]),
          refreshable(handleRefresh),
          animation(Animation.default, editMode),
          environment("editMode", editMode ? "active" : "inactive"),
        ]}
      >
        <Section title="Expo UI List Demo">
          <Label title="BottomSheet" />
          <Button
            onPress={() => {
              router.push("/expo-ui/AnimationModifierScreen");
            }}
            modifiers={[tag("animation-modifier-button")]}
          >
            <Text>Open Animation Modifier Screen</Text>
          </Button>
        </Section>
        <Link href="/expo-ui/BottomSheet" asChild>
          <Button>
            <Text>Open Bottom Sheet Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Button" asChild>
          <Button>
            <Text>Open Button Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Chart" asChild>
          <Button>
            <Text>Open Chart Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/ColorPicker" asChild>
          <Button>
            <Text>Open Color Picker Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/ContentTransition" asChild>
          <Button>
            <Text>Open Content Transition Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/ContextMenu" asChild>
          <Button>
            <Text>Open Context Menu Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/DatePicker" asChild>
          <Button>
            <Text>Open Date Picker Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Form" asChild>
          <Button>
            <Text>Open Form Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Gauge" asChild>
          <Button>
            <Text>Open Gauge Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/GlassEffect" asChild>
          <Button>
            <Text>Open Glass Effect Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Grid" asChild>
          <Button>
            <Text>Open Grid Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/HostIgnoreSafeAreaKeyboard" asChild>
          <Button>
            <Text>Open Host Ignore SafeArea Keyboard Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/HostRNView" asChild>
          <Button>
            <Text>Open Host RN View Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Image" asChild>
          <Button>
            <Text>Open Image Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/MatchedGeometryEffect" asChild>
          <Button>
            <Text>Open Matched Geometry Effect Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Menu" asChild>
          <Button>
            <Text>Open Menu Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Modifiers" asChild>
          <Button>
            <Text>Open Modifiers Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Picker" asChild>
          <Button>
            <Text>Open Picker Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Popover" asChild>
          <Button>
            <Text>Open Popover Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Progress" asChild>
          <Button>
            <Text>Open Progress Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/RTL" asChild>
          <Button>
            <Text>Open RTL Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Section" asChild>
          <Button>
            <Text>Open Section Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Shape" asChild>
          <Button>
            <Text>Open Shape Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/ShareLink" asChild>
          <Button>
            <Text>Open Share Link Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Slider" asChild>
          <Button>
            <Text>Open Slider Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Stepper" asChild>
          <Button>
            <Text>Open Stepper Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Text" asChild>
          <Button>
            <Text>Open Text Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/TextInput" asChild>
          <Button>
            <Text>Open Text Input Screen</Text>
          </Button>
        </Link>
        <Link href="/expo-ui/Toogle" asChild>
          <Button>
            <Text>Open Toggle Screen</Text>
          </Button>
        </Link>

        <Section title="Settings">
          <Toggle
            label="Edit Mode"
            isOn={editMode}
            onIsOnChange={setEditMode}
          />
          <Picker
            label="List Style"
            selection={listStyleIndex}
            onSelectionChange={setListStyleIndex}
            modifiers={[pickerStyle("menu")]}
          >
            {LIST_STYLES.map((style, i) => (
              <Text key={style} modifiers={[tag(i)]}>
                {style}
              </Text>
            ))}
          </Picker>
          <Button label="Reset Items" onPress={resetItems} />
          <Button label="Clear Selection" onPress={clearSelection} />
        </Section>

        <Section title="Info">
          <Label title={`${items.length} items`} systemImage="number" />
          <Label
            title={
              selectedIds.length > 0
                ? `Selected: ${selectedIds.join(", ")}`
                : "None selected"
            }
            systemImage="checkmark.circle"
            modifiers={[
              foregroundStyle(selectedIds.length > 0 ? "blue" : "gray"),
            ]}
          />
        </Section>

        <Section
          title="Items"
          footer={<Text>Swipe to delete, drag to reorder</Text>}
        >
          <List.ForEach
            onDelete={handleDelete}
            onMove={handleMove}
            modifiers={[animation(Animation.default, editMode)]}
          >
            {items.map((item) => (
              <Label
                key={item.id}
                title={item.title}
                systemImage={item.icon}
                modifiers={[tag(item.id)]}
              />
            ))}
          </List.ForEach>
        </Section>
      </List>
    </Host>
  );
}
