import {
	BookIcon,
	ChevronRightIcon,
	Info,
	PaletteIcon,
	StoreIcon,
} from "lucide-react";
import {
	Item,
	ItemActions,
	ItemContent,
	ItemDescription,
	ItemMedia,
	ItemTitle,
} from "@/components/ui/item";
import { Button } from "./ui/button";

export const Farmstand = () => (
	<Item
		variant="outline"
		render={
			<a href="/farmstand">
				<ItemMedia variant="icon">
					<StoreIcon />
				</ItemMedia>
				<ItemContent>
					<ItemTitle>Farmstand</ItemTitle>
					<ItemDescription>
						Discover handmade goods and offerings from our family’s homestead.
					</ItemDescription>
				</ItemContent>
				<ItemActions>
					<ChevronRightIcon className="size-4" />
				</ItemActions>
			</a>
		}
	/>
);
export const Workshop = () => (
	<Item
		variant="outline"
		render={
			<a href="/workshop">
				<ItemMedia variant="icon">
					<PaletteIcon />
				</ItemMedia>
				<ItemContent>
					<ItemTitle>Workshop</ItemTitle>
					<ItemDescription>
						Come learn a useful skill, make something beautiful, and enjoy the
						company of friends.
					</ItemDescription>
				</ItemContent>
				<ItemActions>
					<ChevronRightIcon className="size-4" />
				</ItemActions>
			</a>
		}
	/>
);

export const PLL = () => (
	<Item
		variant="outline"
		render={
			<a href="https://plumfieldlibrary.com">
				<ItemMedia variant="icon">
					<BookIcon />
				</ItemMedia>
				<ItemContent>
					<ItemTitle>Plumfield Library</ItemTitle>
				</ItemContent>
				<ItemActions>
					<ChevronRightIcon className="size-4" />
				</ItemActions>
			</a>
		}
	/>
);
export const About = () => (
	<Button>
		About Us
		<ChevronRightIcon />
	</Button>
);
