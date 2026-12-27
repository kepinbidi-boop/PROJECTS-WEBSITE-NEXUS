import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const migrationPaths=[
  "0001_initial.sql",
  "0002_auth_rate_limits.sql",
  "0003_live_presence_room_invites.sql",
  "0004_dm_stickers.sql",
  "0005_dm_read_receipts.sql",
  "0006_dm_message_reactions.sql",
  "0007_google_oauth_accounts.sql",
  "0008_unique_oauth_account_per_user.sql",
  "0009_profile_avatar_frames.sql",
  "0010_profile_media_and_rtc_signals.sql",
  "0011_rtc_renegotiation_signals.sql"
];

export function createInMemoryD1({migrations=migrationPaths}={}){
  const sqlite=new DatabaseSync(":memory:");
  sqlite.exec("PRAGMA foreign_keys=ON;");
  for(const name of migrations){
    sqlite.exec(readFileSync(resolve(process.cwd(),"apps/api/migrations",name),"utf8"));
  }

  function prepared(sql,params=[]){
    return {
      sql,
      params,
      bind(...values){return prepared(sql,values)},
      first(){return sqlite.prepare(sql).get(...params)??null},
      all(){
        const results=sqlite.prepare(sql).all(...params);
        return {
          success:true,
          results,
          meta:{changes:0,last_row_id:0,rows_read:results.length,rows_written:0}
        };
      },
      run(){
        const result=sqlite.prepare(sql).run(...params);
        return {
          success:true,
          meta:{
            changes:Number(result.changes||0),
            last_row_id:Number(result.lastInsertRowid||0),
            rows_written:Number(result.changes||0)
          }
        };
      }
    };
  }

  const DB={
    prepare(sql){return prepared(sql)},
    async batch(statements){
      sqlite.exec("BEGIN");
      try{
        const results=statements.map(statement=>statement.run());
        sqlite.exec("COMMIT");
        return results;
      }catch(error){
        sqlite.exec("ROLLBACK");
        throw error;
      }
    },
    close(){sqlite.close()}
  };
  return {DB,sqlite};
}
