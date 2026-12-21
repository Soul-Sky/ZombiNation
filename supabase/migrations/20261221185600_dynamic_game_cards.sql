update public.site_content
set document = jsonb_set(
  document
    #- array['text','games.wow.name']
    #- array['text','games.wow.description']
    #- array['text','games.aion.name']
    #- array['text','games.aion.description']
    #- array['text','games.other.name']
    #- array['text','games.other.description'],
  '{games}',
  jsonb_build_array(
    jsonb_build_object(
      'id','wow','number','01','category','MMORPG','tag','REGOLAMENTO DISPONIBILE',
      'title',document->'text'->'games.wow.name',
      'description',document->'text'->'games.wow.description',
      'action','LEGGI IL REGOLAMENTO','href','#wow-rules','external',false,'featured',true
    ),
    jsonb_build_object(
      'id','aion','number','02','category','MMORPG','tag','AION',
      'title',document->'text'->'games.aion.name',
      'description',document->'text'->'games.aion.description',
      'action','TROVA I COMPAGNI','href','https://discord.gg/26kWMDbDf','external',true
    ),
    jsonb_build_object(
      'id','gw2','number','03','category','MMORPG','tag','∞',
      'title',document->'text'->'games.other.name',
      'description',document->'text'->'games.other.description',
      'action','PARTECIPA SU DISCORD','href','https://discord.gg/26kWMDbDf','external',true
    )
  ),
  true
),
updated_at = now()
where id=1;
