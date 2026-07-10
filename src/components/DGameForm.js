import React, { useState, useEffect } from 'react';
import { connect } from "react-redux";
import useForm from './useForm';

import {
    Box,
    TextField,
    Button,
    Typography,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    FormControlLabel,
    Checkbox,
    Paper
} from '@mui/material';
import * as actions from '../actions/dGame';

const initialFieldvalues = {
    Name: '',
    genreID: '',
    price: '',
    releasedate: '',



}
const DGameForm = (props) => {


    const {
        values,
        setvalues,
        handleChange,
        resetForm
    } = useForm(initialFieldvalues)


    // // Handle checkbox changes separately
    // const handleCheckboxChange = (e) => {
    //     setFormData((prev) => ({
    //         ...prev,
    //         subscribe: e.target.checked,
    //     }));
    // };

    useEffect(() => {
        if (props.currentId && props.currentId !== 0) {
            // Find the specific game object from the Redux list
            const gameToEdit = props.dGameList.find(x => x.id === props.currentId);
            if (gameToEdit) {
                // Populate the state fields so they display in the form inputs
                setvalues({
                    Name: gameToEdit.name || '',
                    gameGenre: String(gameToEdit.genreID || ''), // Keep as string for Select component matching
                    price: String(gameToEdit.price || ''),
                    releasedate: gameToEdit.releaseDate ? gameToEdit.releaseDate.split('T')[0] : '' // Sanitizes "YYYY-MM-DD"
                });
            }
        }
    }, [props.currentId, props.dGameList, setvalues]);

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        // Format the local state precisely for your backend model blueprint
        const formattedData = {
            name: values.Name,
            genreID: parseInt(values.gameGenre) || 1,
            price: parseFloat(values.price) || 0,
            releaseDate: values.releasedate,
        };

        // Callback function to clean up the form state after a database operation finishes
        const onSuccess = () => {
            window.alert(`Saved Successfully!`);
            if (resetForm) resetForm();
            else setvalues(initialFieldvalues);

            // Clear the tracked editing ID if a tracking action handler exists
            if (props.setCurrentId) props.setCurrentId(0);
        };

        // 2. Decide whether to fire an UPDATE or a CREATE operation
        if (props.currentId && props.currentId !== 0) {
            props.updateDgame(props.currentId, formattedData, onSuccess);
        } else {
            props.createDgame(formattedData, onSuccess);
        }
    };
    return (

        <Paper elevation={3} sx={{ maxWidth: 450, margin: '2rem auto', padding: '2rem' }}>
            <Typography variant="h5" component="h2" gutterBottom sx={{ textAlign: 'center', mb: 3 }}>
                User Registration
            </Typography>

            {/* The form container uses Box with 'component="form"' */}
            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}
            >
                {/* Full Name Input */}
                <TextField
                    label=" Name"
                    name="Name"
                    variant="outlined"
                    value={values.Name}
                    onChange={handleChange}
                    required
                    fullWidth
                />
                {/* Full Name Input */}
                <TextField
                    label=" Release Date"
                    name="releasedate"
                    variant="outlined"
                    value={values.releasedate}
                    onChange={handleChange}
                    required
                    fullWidth
                />

                <TextField
                    label=" Price"
                    name="price"
                    variant="outlined"
                    value={values.price || ""}
                    onChange={handleChange}
                    required
                    fullWidth
                />

                {/* Dropdown Selector */}
                <FormControl fullWidth required>
                    <InputLabel id="genre-label">Favorite Game Genre</InputLabel>
                    <Select
                        labelId="genre-label"
                        id="gameGenre"
                        name="gameGenre"
                        value={values.gameGenre}
                        label="Favorite Game Genre"
                        onChange={handleChange}
                    >
                        <MenuItem value="2">RPG (Role-Playing Game)</MenuItem>
                        <MenuItem value="1">FPS (First-Person Shooter)</MenuItem>
                        <MenuItem value="3">Strategy</MenuItem>
                        <MenuItem value="5">Sports</MenuItem>
                    </Select>
                </FormControl>

                {/* Checkbox */}
                {/* <FormControlLabel
                    control={
                        <Checkbox
                            checked={formData.subscribe}
                            onChange={handleCheckboxChange}
                            name="subscribe"
                            color="primary"
                        />
                    }
                    label="Subscribe to newsletter updates"
                /> */}

                {/* Submit Button */}
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="large"
                    fullWidth
                    sx={{ mt: 1 }}
                >
                    Submit Form
                </Button>
            </Box>
        </Paper>);
}

const mapStateToProps = state => ({
    dGameList: state.dGame.list,

})

const mapActionToProps = {
    createDgame: actions.create,
    updateDgame: actions.update,

}

export default connect(mapStateToProps, mapActionToProps)(DGameForm);