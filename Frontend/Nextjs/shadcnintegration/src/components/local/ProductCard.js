import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { use } from "react";

export default function ProductCard({ products }) {
  console.log("products", products);

  let product = use(products);

  return (
    <div className="grid grid-cols-4 gap-4">
      {product.map((product) => {
        return (
          <Card
            key={product.id}
            className="relative mx-auto w-full max-w-sm pt-0"
          >
            <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
            <img
              src={product.image}
              alt="Event cover"
              className="relative z-20 aspect-video w-full object-cover"
            />
            <CardHeader>
              <CardAction>
                <Badge variant="secondary">${product.price}</Badge>
              </CardAction>
              <CardTitle>{product.title}</CardTitle>
              <CardDescription>{product.description}</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button className="w-full">Shop Now</Button>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
