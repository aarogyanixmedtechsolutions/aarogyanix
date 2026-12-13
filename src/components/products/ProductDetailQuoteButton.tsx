"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { useQuoteDrawer } from "@/components/products/QuoteDrawer";
import { FileText } from "lucide-react";

export function ProductDetailQuoteButton({ productName }: { productName: string }) {
  const { openQuote } = useQuoteDrawer();
  return (
    <Button onClick={() => openQuote(productName)} variant="cyan" className="px-6 py-3">
      <FileText className="h-4 w-4" />
      Request Quote for This System
    </Button>
  );
}
