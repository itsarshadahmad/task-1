import Button from "./components/Button";
import Card from "./components/Card";
import CheckList from "./components/CheckList";

export default function App() {
    return (
        <div className="min-h-screen bg-gray-50 grid place-items-center">
            <Card className="w-2xl drop-shadow-xl">
                <CheckList label={"All Pages"} />
                <hr className="my-4 mx-2 text-gray-300" />
                <CheckList label={"Page 1"} className={"my-4"} />
                <CheckList label={"Page 2"} className={"my-4"} />
                <CheckList label={"Page 3"} className={"my-4"} />
                <CheckList label={"Page 4"} className={"my-4"} />
                <hr className="my-4 mx-2 text-gray-300" />
                <Button>Done</Button>
            </Card>
        </div>
    );
}
