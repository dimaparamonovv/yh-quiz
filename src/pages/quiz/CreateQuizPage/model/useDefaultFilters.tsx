import { useSelector } from "react-redux";
import type { RootState } from "@/app/AppStore";

import { COMPLEXITY_LIST } from "@/entities/question";
import { REACT_DEVELOPER_SPECIALIZATION_ID } from "@/entities/specialization/model/constants";
import { useFilter } from "@/features/questionFilter";

export const useDefaultFilters = () => {
  const skills = useSelector((state: RootState) => state.skills.skills);

  const { filter } = useFilter();

  const defaultFilters = {
    skills:
      filter.skills.length > 0
        ? filter.skills
        : skills?.map((skill) => skill.id),
    complexity:
      filter.complexity.length > 0 ? filter.complexity : COMPLEXITY_LIST,
    limit: filter.count,
    specialization: REACT_DEVELOPER_SPECIALIZATION_ID,
  };

  return { defaultFilters };
};
