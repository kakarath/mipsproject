
function AboutStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="About" component={AboutScreen} />
    </Stack.Navigator>
  );
}

function FAQStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="FAQs" component={FAQScreen} />
    </Stack.Navigator>
  );
}

function BlogStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Blogs" component={BlogScreen} />
    </Stack.Navigator>
  );
}

function SupportStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Support" component={SupportScreen} />
    </Stack.Navigator>
  );
}

const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#ffffff",
  },
};

export default function App() {
  return (
    <NavigationContainer theme={AppTheme}>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen
          name="HomeTab"
          component={HomeStack}
          options={{ title: "Home" }}
        />
        <Tab.Screen
          name="AboutTab"
          component={AboutStack}
          options={{ title: "About" }}
        />
        <Tab.Screen
          name="FAQTab"
          component={FAQStack}
          options={{ title: "FAQs" }}
        />
        <Tab.Screen
          name="BlogTab"
          component={BlogStack}
          options={{ title: "Blogs" }}
        />
        <Tab.Screen
          name="SupportTab"
          component={SupportStack}
          options={{ title: "Support" }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
