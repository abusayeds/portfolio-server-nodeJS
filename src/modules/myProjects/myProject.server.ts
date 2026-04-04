import { ProjectModel } from "./myProjects.model";



const createProjectDB = async (payload: any) => {
    const result = await ProjectModel.create(payload);
    return result;
};
const AllProjectDB = async () => {
    const result = await ProjectModel.find();
    return result;
};
const singleProjectDB = async (id: string) => {
    const singleProject = await ProjectModel.findById(id);

    const otherProjects = await ProjectModel.find({
        _id: { $ne: id }
    });

    return {
        singleProject,
        otherProjects
    };
};
const deleteProjectDB = async (id: string) => {
    const result = await ProjectModel.findByIdAndDelete(id);
    return result;
};
const updateProjectDB = async (payload: any, id: string) => {
    const result = await ProjectModel.findByIdAndUpdate(id, payload, {
        new: true,
    });
    return result;
};

export const projectService = {
    createProjectDB,
    AllProjectDB,
    singleProjectDB,
    updateProjectDB,
    deleteProjectDB,
};
