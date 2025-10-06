import Image from "next/image";
import { products } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const purchasedProducts = products.slice(0, 4); // Mock purchased products

const DownloadsTab = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Your Downloads</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {purchasedProducts.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between p-4 border rounded-lg bg-background"
            >
              <div className="flex items-center gap-4">
                <Image
                  src={product.image.imageUrl}
                  alt={product.image.description}
                  width={64}
                  height={64}
                  className="rounded-md object-cover"
                  data-ai-hint={product.image.imageHint}
                />
                <div>
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">{product.category}</p>
                </div>
              </div>
              <Button>
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default DownloadsTab;
