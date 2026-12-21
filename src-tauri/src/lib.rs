use tauri_plugin_dialog::{DialogExt, MessageDialogButtons, MessageDialogKind};
use tauri_plugin_updater::UpdaterExt;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .setup(|app| {
            let handle = app.handle().clone();
            tauri::async_runtime::spawn(async move {
                // Hintergrund-Update-Check gegen GitHub Releases (offline lautlos übersprungen)
                if let Ok(updater) = handle.updater() {
                    if let Ok(Some(update)) = updater.check().await {
                        let msg = format!(
                            "Eine neue Version von Specter ist verfügbar!\n\nInstalliert: v{}\nNeu: v{}\n\nKlicke auf OK, um das signierte Update jetzt herunterzuladen und zu installieren.",
                            update.current_version, update.version
                        );
                        let should_update = handle
                            .dialog()
                            .message(msg)
                            .title("Specter Update verfügbar")
                            .kind(MessageDialogKind::Info)
                            .buttons(MessageDialogButtons::OkCancel)
                            .blocking_show();

                        if should_update {
                            match update.download_and_install(|_, _| {}, || {}).await {
                                Ok(_) => handle.restart(),
                                Err(err) => {
                                    handle
                                        .dialog()
                                        .message(format!(
                                            "Das Update konnte nicht automatisch installiert werden:\n{}\n\nDu kannst die aktuelle Version jederzeit über GitHub Releases herunterladen.",
                                            err
                                        ))
                                        .title("Specter Update-Hinweis")
                                        .kind(MessageDialogKind::Warning)
                                        .blocking_show();
                                }
                            }
                        }
                    }
                }
            });
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("Fehler beim Starten von Specter");
}
