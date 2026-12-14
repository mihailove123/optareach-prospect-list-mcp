"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchProspectLists = void 0;
const axios_1 = __importDefault(require("axios"));
const API_BASE_URL = 'https://optareach.com/api/v1';
const API_KEY = process.env.OPTAREACH_API_KEY;
const fetchProspectLists = () => __awaiter(void 0, void 0, void 0, function* () {
    if (!API_KEY || API_KEY === '') {
        throw new Error('API key is required');
    }
    try {
        const response = yield axios_1.default.get(`${API_BASE_URL}/platforms/prospects/prospect-lists`, {
            headers: {
                'x-api-key': API_KEY,
            }
        });
        return response.data;
    }
    catch (error) {
        console.error('Error fetching prospect lists:', error);
        throw error;
    }
});
exports.fetchProspectLists = fetchProspectLists;
