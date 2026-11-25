import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

export const NavMenu = () => (
	<Popover>
		<PopoverTrigger render={<Button variant="ghost">Menu</Button>} />
		<PopoverContent className="bg-muted">
			<ul className="list-none">
				<li className="p-1 w-full">
					<Button
						render={<a href="/workshop" />}
						variant={"link"}
						className="w-full justify-start text-black"
					>
						Workshop
					</Button>
				</li>
				<li className="p-1 w-full">
					<Button
						render={<a href="/farmstand" />}
						variant={"link"}
						className="w-full justify-start text-black"
					>
						Farmstand
					</Button>
				</li>
			</ul>
		</PopoverContent>
	</Popover>
);
