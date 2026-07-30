use napi::bindgen_prelude::*;
use napi_derive::napi;

#[napi]
#[derive(Default)]
pub struct Application;

#[napi]
impl Application {
  #[napi(constructor)]
  pub fn new() -> Self {
    Self
  }

  #[napi]
  pub fn with_application(&self, path: Unknown<'static>, app: &Application) -> Result<String> {
    app.internal_callback();
    app.inspect_path(path)?;

    Ok("mounted application successfully".to_string())
  }

  #[napi]
  pub fn with_function_handlers(
    &self,
    method: String,
    path: Unknown<'static>,
    handlers: Vec<Function<'static>>,
  ) -> Result<()> {
    println!("Method: {}", method);

    self.inspect_path(path)?;

    handlers.len();

    self.native_simple_log(format!("Number of handlers: {}", handlers.len()));

    Ok(())
  }

  #[napi]
  pub fn with_unknown_handlers(
    &self,
    path: Unknown<'static>,
    handlers: Vec<Unknown<'static>>,
  ) -> Result<()> {
    self.inspect_path(path)?;

    self.native_simple_log(format!("Number of handlers: {}", handlers.len()));

    Ok(())
  }

  fn inspect_path(&self, path: Unknown<'static>) -> Result<()> {
    match path.get_type()? {
      ValueType::String => {
        let s: String = path.coerce_to_string()?.into_utf8()?.into_owned()?;

        println!("string route: {}", s);
      }

      ValueType::Object => {
        println!("Probably a RegExp");
      }

      other => {
        println!("Unexpected type: {:?}", other);
      }
    }

    Ok(())
  }

  fn internal_callback(&self) {
    println!("I have been called from a mounted application");
  }

  fn native_simple_log(&self, message: impl AsRef<str>) {
    println!("NATIVE MESSAGE: {}", message.as_ref())
  }
}
