export type { Skill } from "./model/types";

export { useGetSkillsQuery } from "./api/skillsApi";
export { skillsApi } from "./api/skillsApi";

export { setSkills, skillsReducer } from "./model/skillsSlice";
