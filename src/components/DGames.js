import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import * as actions from "../actions/dGame";
import {
    Box,
    Grid,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    IconButton
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import DGameForm from './DGameForm'

const DGames = (props) => {
    const { dGameList = [] } = props;

    const [currentId, setCurrentId] = useState(0)

    useEffect(() => {
        props.fetchallDgames()
    }, [])

    const columns = dGameList.length > 0 ? Object.keys(dGameList[0]) : [];

    // Helper handler for deletion
    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this game?")) {

            if (props.deleteDgame) {
                props.deleteDgame(id);
            } else {
                console.warn("deleteDgame action is not mapped to props yet.");
            }
        }
    };

    // const handleEdit = (game) => {
    //     console.log("Editing game:", game);

    //     if (props.setCurrentId) {
    //         props.setCurrentId(game.id);
    //     }
    // };

    return (
        <Grid container>

            <Grid xs={6}>
                
                <DGameForm {...({currentId, setCurrentId})}  />
            </Grid>
            <Grid xs={6}>
                <Box>
                    {dGameList.length === 0 ? (
                        <Typography variant="body2" color="text.secondary">
                            No games found.
                        </Typography>
                    ) : (
                        <TableContainer component={Paper} variant="outlined">
                            <Table size="small">
                                <TableHead>
                                    <TableRow>

                                        {columns.map((col) => (
                                            <TableCell key={col} sx={{ fontWeight: 600, bgcolor: "grey.50" }}>
                                                {formatHeader(col)}
                                            </TableCell>
                                        ))}

                                        <TableCell sx={{ fontWeight: 600, bgcolor: "grey.50" }}>Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {dGameList.map((game, i) => (
                                        <TableRow key={game.id ?? i} hover>
                                            {columns.map((col) => (
                                                <TableCell key={col}>{renderValue(game[col])}</TableCell>
                                            ))}

                                            {/* 3. Rendered the button in its own cell per row */}
                                            <TableCell>
                                                <IconButton
                                                    aria-label="edit"
                                                    color="primary"
                                                    onClick={()=>{setCurrentId(game.id)}}
                                                    //onClick={() => handleEdit(game)}
                                                >
                                                    <EditIcon />
                                                </IconButton>
                                                <IconButton
                                                    aria-label="delete"
                                                    color="error"
                                                    onClick={() => handleDelete(game.id)}
                                                >
                                                    <DeleteIcon />
                                                </IconButton>
                                            </TableCell>

                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}
                </Box>
            </Grid>

        </Grid>
    );
}

function formatHeader(key) {
    return key
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (s) => s.toUpperCase())
        .trim();
}

function renderValue(value) {
    if (value === null || value === undefined) return "—";
    if (typeof value === "boolean") return value ? "Yes" : "No";
    if (typeof value === "object") return JSON.stringify(value);
    return String(value);
}

const mapStateToProps = state => ({
    dGameList: state.dGame.list
})

const mapActionToProps = {
    fetchallDgames: actions.fetchall,
    createDgame: actions.create,
    deleteDgame: actions.Delete
}

export default connect(mapStateToProps, mapActionToProps)(DGames);