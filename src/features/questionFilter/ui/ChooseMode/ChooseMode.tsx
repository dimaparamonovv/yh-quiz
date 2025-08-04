import { useState } from "react";

import { Filter } from "@/shared/ui/Filter";

import { modes } from "../../model/constants";

export const ChooseMode = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const onChooseMode = (id: number) => {
    setSelectedId(selectedId === id ? null : id);
  };

  const preparedData = modes.map((item) => ({
    id: item.id,
    title: item.title,
    isActive: selectedId === item.id,
  }));

  return (
    <Filter
      items={preparedData}
      onClick={onChooseMode}
      title="Выберите режим"
    />
  );
};
