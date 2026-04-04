import httpStatus from "http-status";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { PortfolioModel } from "./profile.model";

const updateMyProfile = catchAsync(async (req, res) => {
    const result = await PortfolioModel.updateOne({}, req.body, { upsert: true });
    sendResponse(res, {
        success: true,
        statusCode: httpStatus.OK,
        message: ` retrieved successfully.`,
        data: result,
    });
});
const myProfile = catchAsync(async (req, res) => {
    const result = await PortfolioModel.findOne({});
    sendResponse(res, {
        success: true,
        statusCode: httpStatus.OK,
        message: ` retrieved successfully.`,
        data: result,
    });
});



export const myProfileController = {
    updateMyProfile, myProfile
}