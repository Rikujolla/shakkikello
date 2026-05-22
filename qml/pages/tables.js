function clearRecent() {
    //console.log("Clearing recent moves")
    var db = LocalStorage.openDatabaseSync("ChessDB", "1.0", "Chess database", 1000000);

    db.transaction(
        function(tx) {
            // Create the table, if not existing
            tx.executeSql('CREATE TABLE IF NOT EXISTS Recentmoves(stockwhite TEXT, stockblack TEXT, pgnwhite TEXT, pgnblack TEXT, comment TEXT)');

            // Deleting all entries from recent moves
            tx.executeSql('DELETE FROM Recentmoves');
            var dateTagi
            var date1 = new Date;
            dateTagi = date1.getFullYear() + "." + ((date1.getMonth()+1)<10 ? "0":"") +(date1.getMonth()+1)
                    + "." + ((date1.getDate())<10 ? "0":"") + date1.getDate();

            // Adding comment row
            tx.executeSql('INSERT INTO Recentmoves VALUES(?, ?, ?, ?, ?)', [ 'Event', 'Local Event', 'e', 'e', '[ssss]' ]);
            tx.executeSql('INSERT INTO Recentmoves VALUES(?, ?, ?, ?, ?)', [ 'Site', 'Local Site', 'e', 'e', '[ssss]' ]);
            tx.executeSql('INSERT INTO Recentmoves VALUES(?, ?, ?, ?, ?)', [ 'Date', dateTagi, 'e', 'e', '[ssss]' ]);
            tx.executeSql('INSERT INTO Recentmoves VALUES(?, ?, ?, ?, ?)', [ 'Round', '1', 'e', 'e', '[ssss]' ]);
            tx.executeSql('INSERT INTO Recentmoves VALUES(?, ?, ?, ?, ?)', [ 'White', 'Me', 'e', 'e', '[ssss]' ]);
            if (playMode == "stockfish") {
                tx.executeSql('INSERT INTO Recentmoves VALUES(?, ?, ?, ?, ?)', [ 'Black', 'Stockfish, v6', 'e', 'e', '[ssss]' ]);
            }
            else {
                tx.executeSql('INSERT INTO Recentmoves VALUES(?, ?, ?, ?, ?)', [ 'Black', 'You', 'e', 'e', '[ssss]' ]);
            }

            tx.executeSql('INSERT INTO Recentmoves VALUES(?, ?, ?, ?, ?)', [ 'Result', '*', 'e', 'e', '[ssss]' ]);

        }
    )

}

function addMove() {
    //console.log("Adding recent moves")
    var db = LocalStorage.openDatabaseSync("ChessDB", "1.0", "Chess database", 1000000);

    db.transaction(
        function(tx) {
            // Create the table, if not existing
            tx.executeSql('CREATE TABLE IF NOT EXISTS Recentmoves(stockwhite TEXT, stockblack TEXT, pgnwhite TEXT, pgnblack TEXT, comment TEXT)');

            // Adding amove
            if (tilat.valko) {
                tx.executeSql('INSERT INTO Recentmoves VALUES(?, ?, ?, ?, ?)', [ hopo.test, ' ', 'e4', 'c5', '{comment}' ]);
            }
            else {
                tx.executeSql('UPDATE Recentmoves SET stockblack=? WHERE ROWID = last_insert_rowid()', [hopo.test]);
            }
        }
    )

}

// Adding the recent game to openings
function fillRecentGameToOpening() {
    //console.log("Adding recent game to openings")
    var db = LocalStorage.openDatabaseSync("ChessDB", "1.0", "Chess database", 1000000);
    db.transaction(
                function(tx) {
                    tx.executeSql('CREATE TABLE IF NOT EXISTS Recentmoves(stockwhite TEXT, stockblack TEXT, pgnwhite TEXT, pgnblack TEXT, comment TEXT)');
                    var rs = tx.executeSql('SELECT * FROM Recentmoves');
                    var movetemp = ""
                    for(var j = 7; j < rs.rows.length; j++) {
                        //if (printlogs) {
                            movetemp = movetemp + rs.rows.item(j).stockwhite + rs.rows.item(j).stockblack
                            if (printlogs) {console.log(j, rs.rows.length, rs.rows.item(j).stockwhite, rs.rows.item(j).stockblack, movetemp)}
                        //}
                    }
                    if (movetemp.slice(movetemp.length-1, movetemp.length) == " "){
                        openingGameMoves = movetemp.slice(0,movetemp.length-1);
                        if (printlogs) {console.log("Movetemp repaired")}
                    }
                    else {
                        openingGameMoves = movetemp;
                        if (printlogs) {console.log("Movetemp as is")}
                    }

                }
                )
}
