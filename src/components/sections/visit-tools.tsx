"use client";

import { useState } from "react";
import {
  changeTicketQuantity,
  initialTicketSelection,
  selectTicketProduct,
  type TicketSelection,
} from "@/features/ticket-calculator/ticket-calculator";
import { Expedition } from "./expedition";
import { Planner } from "./planner";

export function VisitTools() {
  const [transfer, setTransfer] = useState(0);
  const [date, setDate] = useState("");
  const [selection, setSelection] = useState(initialTicketSelection);

  function chooseProduct(product: TicketSelection["product"]) {
    setSelection((current) => selectTicketProduct(current, product, date));
  }

  return (
    <>
      <Planner
        onChooseProduct={(product) => {
          chooseProduct(product);
          setTransfer((value) => value + 1);
        }}
      />
      <Expedition
        selection={selection}
        transfer={transfer}
        onChooseProduct={chooseProduct}
        date={date}
        onChangeDate={(nextDate) => {
          setDate(nextDate);
          setSelection((current) =>
            selectTicketProduct(current, current.product, nextDate),
          );
        }}
        onChangeCount={(id, change) =>
          setSelection((current) =>
            changeTicketQuantity(current, id, change, date),
          )
        }
      />
    </>
  );
}
