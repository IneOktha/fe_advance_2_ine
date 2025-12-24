import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import courseService from '../../src/services/api/courseService';

export const fetchCourses = createAsyncThunk('courses/fetchAll', async () => {
    const data = await courseService.getAllCourses();
    return data;
});

export const addCourse = createAsyncThunk('courses/add', async (course) => {
    const data = await courseService.createCourse(course);
    return data;
});

export const updateCourse = createAsyncThunk('courses/update', async ({ id, updates }) => {
    const data = await courseService.updateCourse(id, updates);
    return data;
});

export const deleteCourse = createAsyncThunk('courses/delete', async (id) => {
    await courseService.deleteCourse(id);
    return id;
});

const courseSlice = createSlice({
    name: 'courses',
    initialState: {
        list: [],
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCourses.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchCourses.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.list = action.payload;
            })
            .addCase(fetchCourses.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })
            .addCase(addCourse.fulfilled, (state, action) => {
                state.list.push(action.payload);
            })
            .addCase(updateCourse.fulfilled, (state, action) => {
                const index = state.list.findIndex((c) => c.id === action.payload.id);
                if (index !== -1) {
                    state.list[index] = action.payload;
                }
            })
            .addCase(deleteCourse.fulfilled, (state, action) => {
                state.list = state.list.filter((c) => c.id !== action.payload);
            });
    },
});

export default courseSlice.reducer;
