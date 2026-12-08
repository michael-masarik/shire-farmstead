import { NavMenu } from "./NavMenu";
import { Button } from "./ui/button";
export const Nav = () => (
	<nav className="p-4 bg-primary text-white flex justify-between text-2xl sticky top-0 left-0">
		<Button render={<a href="/" />} variant="link" className="text-white">
			Shire Farmstead
		</Button>
		<NavMenu />
	</nav>
);
